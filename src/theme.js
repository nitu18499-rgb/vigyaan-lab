// Vigyaan Lab - colour and spacing tokens (single place to restyle the app)
export const colors = {
  bg: '#0E1424',
  surface: '#16203A',
  surface2: '#1E2B4D',
  border: '#2A3A62',
  text: '#EAF0FF',
  muted: '#9AA8C7',
  primary: '#35D6C4',
  primaryDark: '#0F6F66',
  accent: '#8B7CFF',
  amber: '#FFC247',
  danger: '#FF6B86',
  userBubble: '#2F5BFF',
  code: '#0A0F1E',
};

export const shadow = { shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 6 };
export const glow = (c) => ({ shadowColor: c, shadowOpacity: 0.6, shadowRadius: 12, shadowOffset: { width: 0, height: 0 }, elevation: 8 });

export const radius = { sm: 8, md: 14, lg: 20, pill: 999 };
