// Global state shared by the Store tab and the Practical Lab tab.
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PRODUCT_MAP } from '../data/products';
import { applyAction, advanceOneDay } from '../utils/simulation';

const STORAGE_KEY = 'vigyaan_lab_state_v1';
const emptyLab = { inventory: {}, itemStates: {}, day: 0, log: [], savedAt: null };
const LabContext = createContext(null);

const stamp = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const ACTION_LABEL = { mix: 'Mixed', cut: 'Cut/dissected', pour: 'Poured water on', heat: 'Applied heat to' };

export function LabProvider({ children }) {
  const [lab, setLab] = useState(emptyLab);
  const [ready, setReady] = useState(false);
  const ref = useRef(emptyLab); // always holds the latest lab state

  const commit = useCallback((next) => {
    ref.current = next;
    setLab(next);
  }, []);

  // Load saved lab on app start
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          commit({ ...emptyLab, ...parsed });
        }
      } catch (e) {
        console.warn('Could not load saved lab', e);
      } finally {
        setReady(true);
      }
    })();
  }, [commit]);

  const addToLab = useCallback(
    (product) => {
      const cur = ref.current;
      const count = (cur.inventory[product.id] || 0) + 1;
      commit({
        ...cur,
        inventory: { ...cur.inventory, [product.id]: count },
        log: [
          ...cur.log,
          { day: cur.day, time: stamp(), text: `Collected 1 x ${product.name} from the Free Store (now ${count} in lab).` },
        ],
      });
      return count;
    },
    [commit]
  );

  const runAction = useCallback(
    (action, selectedIds) => {
      const cur = ref.current;

      if (action === 'time') {
        const hasItems = Object.keys(cur.inventory).some((id) => cur.inventory[id] > 0);
        if (!hasItems) return { ok: false, message: 'Lab is empty. Add items from the Store first.' };
        const { states, notes } = advanceOneDay(cur.inventory, cur.itemStates);
        const day = cur.day + 1;
        const text =
          `Time travel: advanced 24 hours (Day ${day}). ` +
          (notes.length ? `Observations - ${notes.join('; ')}.` : 'No visible changes.');
        commit({ ...cur, day, itemStates: states, log: [...cur.log, { day, time: stamp(), text }] });
        return { ok: true, message: text, effect: 'time' };
      }

      const items = (selectedIds || [])
        .map((id) => PRODUCT_MAP[id])
        .filter((p) => p && (cur.inventory[p.id] || 0) > 0);
      if (items.length === 0) return { ok: false, message: 'Tap at least 1 item in the inventory first.' };

      const r = applyAction(action, items, cur.itemStates);
      if (!r.ok) return r;

      const text = `${ACTION_LABEL[action]} ${items.map((i) => i.name).join(' + ')}. Result: ${r.message.replace(/\n/g, ' ')}`;
      commit({
        ...cur,
        itemStates: { ...cur.itemStates, ...r.patches },
        log: [...cur.log, { day: cur.day, time: stamp(), text }],
      });
      return { ok: true, message: r.message, effect: action };
    },
    [commit]
  );

  // Logs a line sent by the 3D labs (Electric / Chemistry) into the shared lab journal.
  const addLog = useCallback(
    (text) => {
      const cur = ref.current;
      commit({ ...cur, log: [...cur.log, { day: cur.day, time: stamp(), text: String(text).slice(0, 400) }] });
    },
    [commit]
  );

  const getLog = useCallback(() => ref.current.log, []);

  const saveLab = useCallback(async () => {
    try {
      const cur = ref.current;
      const next = {
        ...cur,
        savedAt: new Date().toISOString(),
        log: [...cur.log, { day: cur.day, time: stamp(), text: 'Project saved on this device.' }],
      };
      commit(next);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return true;
    } catch (e) {
      console.warn('Save failed', e);
      return false;
    }
  }, [commit]);

  return (
    <LabContext.Provider value={{ lab, ready, addToLab, runAction, saveLab, addLog, getLog }}>{children}</LabContext.Provider>
  );
}

export function useLab() {
  const ctx = useContext(LabContext);
  if (!ctx) throw new Error('useLab must be used inside <LabProvider>');
  return ctx;
}
