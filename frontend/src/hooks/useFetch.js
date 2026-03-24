import { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';

/**
 * Custom hook for data fetching with loading, error, and cancellation
 */
export function useFetch(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const cancelTokenRef = useRef(null);

  const refetch = useCallback(async () => {
    // Cancel previous request
    if (cancelTokenRef.current) {
      cancelTokenRef.current.cancel('Request cancelled');
    }
    cancelTokenRef.current = axios.CancelToken.source();

    setLoading(true);
    setError(null);

    try {
      const result = await fetchFn(cancelTokenRef.current.token);
      setData(result);
    } catch (err) {
      if (!axios.isCancel(err)) {
        setError(err.response?.data?.error || err.message || 'Something went wrong');
      }
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    refetch();
    return () => {
      if (cancelTokenRef.current) {
        cancelTokenRef.current.cancel('Component unmounted');
      }
    };
  }, [refetch]);

  return { data, loading, error, refetch };
}

/**
 * Hook for mutation operations (POST, PUT, DELETE)
 */
export function useMutation(mutationFn) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const mutate = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const result = await mutationFn(...args);
      setSuccess(true);
      return result;
    } catch (err) {
      const message = err.response?.data?.error || err.message || 'Operation failed';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [mutationFn]);

  const reset = useCallback(() => {
    setError(null);
    setSuccess(false);
  }, []);

  return { mutate, loading, error, success, reset };
}
