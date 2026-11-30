import React from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Falls back to a flask icon if an icon name does not exist, so the app never shows "?".
export default function AppIcon({ name, size = 24, color = '#fff', style, fallback }) {
  const glyphs = MaterialCommunityIcons.glyphMap || {};
  const safe = glyphs[name] ? name : glyphs[fallback] ? fallback : 'flask-outline';
  return <MaterialCommunityIcons name={safe} size={size} color={color} style={style} />;
}
