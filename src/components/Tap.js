// Drop-in replacement for Pressable: the button squishes a little when pressed and springs back.
import React, { useRef, useState } from 'react';
import { Animated, Pressable } from 'react-native';

const APressable = Animated.createAnimatedComponent(Pressable);

export default function Tap({ style, children, onPressIn, onPressOut, scaleTo = 0.93, disabled, ...rest }) {
  const scale = useRef(new Animated.Value(1)).current;
  const [pressed, setPressed] = useState(false);
  const spring = (v) => Animated.spring(scale, { toValue: v, useNativeDriver: true, speed: 42, bounciness: 9 }).start();
  const state = { pressed };
  return (
    <APressable
      {...rest}
      disabled={disabled}
      onPressIn={(e) => { setPressed(true); spring(scaleTo); if (onPressIn) onPressIn(e); }}
      onPressOut={(e) => { setPressed(false); spring(1); if (onPressOut) onPressOut(e); }}
      style={[typeof style === 'function' ? style(state) : style, { transform: [{ scale }] }]}
    >
      {typeof children === 'function' ? children(state) : children}
    </APressable>
  );
}
