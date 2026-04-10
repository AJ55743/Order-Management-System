import { useState, useCallback } from 'react';
function useApi(apiFunction) {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);
    const execute = useCallback(
    async (...args) => {
      setLoading(true);
      setError(null);
      try {
        const result = await apiFunction(...args);
        setData(result);
        return { success: true, data: result };
      } catch (err) {
        const message = err?.response?.data?.message || err.message || 'Unknown error';
        setError(message);
        return { success: false, error: message };
      } finally {
        setLoading(false);
      }
    },
    [apiFunction]   
  );
  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);
  return { data, loading, error, execute, reset };
}
export default useApi;
