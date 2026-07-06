/** Haptic feedback via Vibration API — silently no-ops on unsupported devices */
export const haptic = {
  tap:     () => navigator.vibrate?.(10),
  flip:    () => navigator.vibrate?.([12, 8, 12]),
  success: () => navigator.vibrate?.([20, 60, 20]),
  error:   () => navigator.vibrate?.([40, 30, 40, 30, 40]),
};
