import React, { PureComponent } from "react";
import { Animated, Platform, StyleSheet, View } from "react-native";

const getOutputRange = (width, isReversed) =>
  isReversed ? [width, -width] : [-width, width];

const toPercent = (value) => `${Math.round(value * 10000) / 100}%`;

/**
 * Builds the shimmer as a CSS `linear-gradient()` for React Native's built-in
 * `backgroundImage` style (New Architecture, RN 0.76+), so no native gradient
 * package is needed.
 * The gradient line runs from -100% to 200% of the shimmer's width, and each
 * `location` (0..1) is a position along that line.
 */
const getShimmerGradient = (colors, locations) => {
  const hasLocations =
    Array.isArray(locations) && locations.length === colors.length;
  const stops = colors.map((color, index) => {
    const location = hasLocations
      ? locations[index]
      : colors.length > 1 ? index / (colors.length - 1) : 0;
    return `${color} ${toPercent(-1 + location * 3)}`;
  });
  return `linear-gradient(to right, ${stops.join(", ")})`;
};

class ShimmerPlaceholder extends PureComponent {
  state = {
    beginShimmerPosition: new Animated.Value(-1),
  };
  getAnimated = () => {
    const { delay, duration, isInteraction } = this.props;
    return Animated.loop(
      Animated.timing(this.state.beginShimmerPosition, {
        toValue: 1,
        delay,
        duration,
        useNativeDriver: Platform.OS !== "web",
        isInteraction,
      })
    );
  };
  animatedValue = this.getAnimated();

  render() {
    return (
      <BasedShimmerPlaceholder
        {...this.props}
        animatedValue={this.animatedValue}
        beginShimmerPosition={this.state.beginShimmerPosition}
      />
    );
  }
}

ShimmerPlaceholder.defaultProps = {
  delay: 0,
  duration: 1000,
  isInteraction: true,
};

const BasedShimmerPlaceholder = (props) => {
  const {
    width = 200,
    height = 15,
    shimmerColors = ["#ebebeb", "#c5c5c5", "#ebebeb"],
    isReversed = false,
    stopAutoRun = false,
    visible,
    location = [0.3, 0.5, 0.7],
    style,
    contentStyle,
    shimmerStyle,
    children,
    animatedValue,
    beginShimmerPosition,
    shimmerWidthPercent = 1,
    containerProps,
    shimmerContainerProps,
    childrenContainerProps,
  } = props;

  const shimmerGradient = React.useMemo(
    () => getShimmerGradient(shimmerColors, location),
    [shimmerColors.join(), location.join()]
  );

  const linearTranslate = beginShimmerPosition.interpolate({
    inputRange: [-1, 1],
    outputRange: getOutputRange(width, isReversed),
  });

  React.useEffect(() => {
    if (!stopAutoRun) {
      animatedValue.start();
    }
    return () => {
      animatedValue.stop();
    };
  }, [stopAutoRun]);

  React.useEffect(() => {
    if (visible) {
      animatedValue.stop();
    }
    if (!visible && !stopAutoRun) {
      animatedValue.start();
    }
  }, [visible, stopAutoRun]);

  return (
    <View
      style={[
        !visible && { height, width },
        styles.container,
        !visible && shimmerStyle,
        style,
      ]}
      {...containerProps}
    >
      {/* Force render children to restrict rendering twice */}
      <View
        style={[
          !visible && { width: 0, height: 0, opacity: 0 },
          visible && contentStyle,
        ]}
        {...childrenContainerProps}
      >
        {children}
      </View>
      {!visible && (
        <View
          style={{ flex: 1, backgroundColor: shimmerColors[0] }}
          {...shimmerContainerProps}
        >
          <Animated.View
            style={{ flex: 1, transform: [{ translateX: linearTranslate }] }}
          >
            <View
              style={{
                flex: 1,
                width: width * shimmerWidthPercent,
                // Both keys are set so it works on versions that only know the
                // `experimental_` prefix and on versions where it is stable.
                experimental_backgroundImage: shimmerGradient,
                backgroundImage: shimmerGradient,
              }}
            />
          </Animated.View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
});

/**
 * @deprecated A gradient component is no longer needed: the shimmer uses React
 * Native's built-in CSS gradient. Use the default export directly. Kept so
 * existing `createShimmerPlaceholder(LinearGradient)` calls keep working; the
 * argument is ignored.
 */
export const createShimmerPlaceholder = () =>
  React.forwardRef((props, ref) => <ShimmerPlaceholder ref={ref} {...props} />);

export default ShimmerPlaceholder;
