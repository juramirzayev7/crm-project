import { useCallback, useEffect, useState } from "react";
import { getErrorMessage } from "../services/api";

/**
 * Service `getAll(params)` ni chaqirib, jadval uchun holat beradi.
 * `params` o'zgarganda avtomatik qayta yuklaydi.
 */
export default function useList(service, params = {}) {
  const key = JSON.stringify(params);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const data = await service.getAll(JSON.parse(key));
      setRows(data);
      setError("");
    } catch (err) {
      setRows([]);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [service, key]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { rows, loading, error, reload };
}
