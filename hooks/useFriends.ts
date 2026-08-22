import { useState, useEffect, useCallback } from 'react';
import { Friend } from '../types';
import { getFriends, addFriendByUsername, removeFriend, updateFriend, searchUsers } from '../services/chat/friends';

export function useFriends() {
  const [friends, setFriends] = useState<Friend[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    const data = await getFriends();
    setFriends(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const add = useCallback(async (username: string) => {
    const friend = await addFriendByUsername(username);
    await refresh();
    return friend;
  }, [refresh]);

  const remove = useCallback(async (id: string) => {
    await removeFriend(id);
    await refresh();
  }, [refresh]);

  const block = useCallback(async (id: string) => {
    await updateFriend(id, { status: 'blocked' });
    await refresh();
  }, [refresh]);

  const search = useCallback(async (query: string) => {
    return searchUsers(query);
  }, []);

  return { friends, loading, refresh, add, remove, block, search };
}
