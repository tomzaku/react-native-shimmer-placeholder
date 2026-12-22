import * as React from 'react';
import { Animated, ViewProps } from 'react-native';

export interface ShimmerPlaceholderProps {
    width?: number | string;
    height?: number | string;
    shimmerWidthPercent?: number;
    duration?: number;
    delay?: number;
    shimmerColors?: string[];
    location?: number[];
    isReversed?: boolean;
    stopAutoRun?: boolean;
    visible?: boolean;
    children?: any;
    style?: any;
    shimmerStyle?: any;
    contentStyle?: any;
    isInteraction?: boolean;
    containerProps?: ViewProps;
    shimmerContainerProps?: ViewProps;
    childrenContainerProps?: ViewProps;
}

declare class ShimmerPlaceholder extends React.Component<ShimmerPlaceholderProps, any> {
    getAnimated(): Animated.CompositeAnimation;
}

/** @deprecated No gradient component is needed any more; use the default export. Any argument is ignored. */
export declare const createShimmerPlaceholder: (LinearGradient?: unknown) => typeof ShimmerPlaceholder;

export default ShimmerPlaceholder;
