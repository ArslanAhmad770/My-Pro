import React, { useRef, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { TText, TView } from './Themed';
import { useTheme } from '../hooks/useTheme';
import { AnimatedButton } from './AnimatedButton';
import { recognizeMathFromImage, suggestMathFromText } from '../services/ocr/camera';

interface CameraScannerProps {
  onDetected: (question: string) => void;
  onCancel: () => void;
}

export function CameraScanner({ onDetected, onCancel }: CameraScannerProps) {
  const { theme } = useTheme();
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [facing, setFacing] = useState<'front' | 'back'>('back');
  const [flash, setFlash] = useState(false);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [detected, setDetected] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!permission) return <ActivityIndicator color={theme.accent} style={{ marginTop: 40 }} />;

  if (!permission.granted) {
    return (
      <TView style={styles.permission}>
        <Ionicons name="scan-outline" size={64} color={theme.accent} />
        <TText style={styles.permissionTitle}>Scan Math Problems</TText>
        <TText style={[styles.permissionText, { color: theme.textSecondary }]}>
          MADS MATHS needs camera access so you can photograph a mathematics question and solve it.
        </TText>
        <AnimatedButton title="Continue" onPress={requestPermission} variant="primary" style={{ marginTop: 24 }} />
        <AnimatedButton title="Not Now" onPress={onCancel} variant="ghost" style={{ marginTop: 12 }} />
      </TView>
    );
  }

  const takePhoto = async () => {
    try {
      const photo = await cameraRef.current?.takePictureAsync({ quality: 0.8 });
      if (photo?.uri) setPhotoUri(photo.uri);
    } catch {}
  };

  const processPhoto = async () => {
    if (!photoUri) return;
    setScanning(true);
    setError(null);
    try {
      await new Promise((res) => setTimeout(res, 1200));
      const result = await recognizeMathFromImage(photoUri);
      if (result.success && result.text) {
        setDetected(suggestMathFromText(result.text));
      } else {
        setError(result.reason || 'Could not read this clearly.');
      }
    } catch {
      setError('Could not read this clearly.');
    } finally {
      setScanning(false);
    }
  };

  if (photoUri) {
    return (
      <TView style={styles.container}>
        <Image source={{ uri: photoUri }} style={styles.preview} />
        {scanning ? (
          <View style={styles.overlay}>
            <ActivityIndicator size="large" color={theme.accent} />
            <TText style={[styles.overlayText, { color: theme.text }]}>Scanning...</TText>
          </View>
        ) : error ? (
          <View style={[styles.overlay, { backgroundColor: 'rgba(0,0,0,0.7)' }]}>
            <Ionicons name="alert-circle-outline" size={48} color={theme.error} />
            <TText style={[styles.overlayText, { color: theme.text }]}>{error}</TText>
            <View style={styles.row}>
              <AnimatedButton title="Retake" onPress={() => { setPhotoUri(null); setError(null); }} variant="secondary" style={styles.smallBtn} />
              <AnimatedButton title="Edit Question" onPress={() => onDetected(detected)} variant="primary" style={styles.smallBtn} />
            </View>
          </View>
        ) : detected ? (
          <View style={[styles.overlay, { backgroundColor: 'rgba(0,0,0,0.7)' }]}>
            <TText style={[styles.overlayText, { color: theme.text }]}>Question detected:</TText>
            <TText style={[styles.detectedText, { color: theme.text, backgroundColor: theme.surface }]}>{detected}</TText>
            <View style={styles.row}>
              <AnimatedButton title="Retake" onPress={() => { setPhotoUri(null); setDetected(''); }} variant="secondary" style={styles.smallBtn} />
              <AnimatedButton title="Solve" onPress={() => onDetected(detected)} variant="primary" style={styles.smallBtn} />
            </View>
          </View>
        ) : (
          <View style={[styles.overlay, { backgroundColor: 'rgba(0,0,0,0.7)' }]}>
            <View style={styles.row}>
              <AnimatedButton title="Retake" onPress={() => setPhotoUri(null)} variant="secondary" style={styles.smallBtn} />
              <AnimatedButton title="Scan & Solve" onPress={processPhoto} variant="primary" style={styles.smallBtn} />
            </View>
          </View>
        )}
      </TView>
    );
  }

  return (
    <TView style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing} flash={flash ? 'on' : 'off'}>
        <View style={styles.frame}>
          <View style={[styles.corner, styles.topLeft, { borderColor: theme.accent }]} />
          <View style={[styles.corner, styles.topRight, { borderColor: theme.accent }]} />
          <View style={[styles.corner, styles.bottomLeft, { borderColor: theme.accent }]} />
          <View style={[styles.corner, styles.bottomRight, { borderColor: theme.accent }]} />
        </View>
      </CameraView>
      <View style={[styles.controls, { backgroundColor: theme.card }]}>
        <TouchableOpacity onPress={() => setFacing((f) => (f === 'back' ? 'front' : 'back'))} style={styles.controlBtn}>
          <Ionicons name="camera-reverse-outline" size={28} color={theme.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={takePhoto} style={[styles.capture, { backgroundColor: theme.accent }]}>
          <View style={[styles.captureInner, { backgroundColor: '#fff' }]} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setFlash((f) => !f)} style={styles.controlBtn}>
          <Ionicons name={flash ? 'flash' : 'flash-outline'} size={28} color={theme.text} />
        </TouchableOpacity>
      </View>
      <AnimatedButton title="Cancel" onPress={onCancel} variant="ghost" style={styles.cancel} />
    </TView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  permission: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  permissionTitle: { fontSize: 22, fontWeight: '700', marginTop: 16 },
  permissionText: { textAlign: 'center', marginTop: 12, fontSize: 14 },
  frame: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  corner: { position: 'absolute', width: 40, height: 40, borderWidth: 4 },
  topLeft: { top: '25%', left: '15%', borderRightWidth: 0, borderBottomWidth: 0 },
  topRight: { top: '25%', right: '15%', borderLeftWidth: 0, borderBottomWidth: 0 },
  bottomLeft: { bottom: '25%', left: '15%', borderRightWidth: 0, borderTopWidth: 0 },
  bottomRight: { bottom: '25%', right: '15%', borderLeftWidth: 0, borderTopWidth: 0 },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-evenly', paddingVertical: 20 },
  controlBtn: { padding: 12 },
  capture: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' },
  captureInner: { width: 56, height: 56, borderRadius: 28 },
  cancel: { marginHorizontal: 40, marginBottom: 16 },
  preview: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center', padding: 24 },
  overlayText: { fontSize: 18, fontWeight: '700', marginTop: 16, textAlign: 'center' },
  detectedText: { fontSize: 20, fontWeight: '600', padding: 16, borderRadius: 12, marginVertical: 16, textAlign: 'center' },
  row: { flexDirection: 'row', marginTop: 16 },
  smallBtn: { marginHorizontal: 8 },
});
