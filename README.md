
<h2 align="center">
  React Native Shimmer Placeholder
</h2>
<p align="center">
  <a href="https://www.npmjs.com/package/@mahesh-antroliya/react-native-shimmer-placeholder"><img src="https://img.shields.io/npm/v/@mahesh-antroliya/react-native-shimmer-placeholder.svg?style=flat-square"></a>
  <a href="https://www.npmjs.com/package/@mahesh-antroliya/react-native-shimmer-placeholder"><img src="https://img.shields.io/npm/dm/@mahesh-antroliya/react-native-shimmer-placeholder.svg?style=flat-square"></a>
  <a href="https://packagephobia.now.sh/badge?p=@mahesh-antroliya/react-native-shimmer-placeholder"><img src="https://packagephobia.now.sh/badge?p=@mahesh-antroliya/react-native-shimmer-placeholder"></a>
</p>
<h5 align="center">
Placeholder for both IOS and Android, with no native dependencies
</h5>

> Maintained fork of [react-native-shimmer-placeholder](https://github.com/tomzaku/react-native-shimmer-placeholder) by [Zaku](https://github.com/tomzaku). This version draws the shimmer with React Native's built-in CSS gradient, so `react-native-linear-gradient` / `expo-linear-gradient` are not needed.

<p align="center">
<img src="https://github.com/mahesh-antroliya/react-native-shimmer-placeholder/blob/master/example.gif?raw=true">
</p>
<!-- <p align="center">
<img src="https://github.com/mahesh-antroliya/react-native-shimmer-placeholder/blob/master/example2.gif?raw=true">
</p> -->

## Get Started
![install size](https://packagephobia.now.sh/badge?p=@mahesh-antroliya/react-native-shimmer-placeholder)

### Installation

`npm i @mahesh-antroliya/react-native-shimmer-placeholder`

or

`yarn add @mahesh-antroliya/react-native-shimmer-placeholder`

> Requires **React Native 0.76+ with the New Architecture**. There are no native dependencies: the shimmer uses React Native's built-in CSS `linear-gradient` background, so neither `react-native-linear-gradient` nor `expo-linear-gradient` is needed.


### Usage

#### Simple

``` jsx
import ShimmerPlaceHolder from '@mahesh-antroliya/react-native-shimmer-placeholder'

<ShimmerPlaceHolder />
<ShimmerPlaceHolder visible={isFetched}>
  <Text>
    Wow, awesome here.
  </Text>
</ShimmerPlaceHolder>
```

#### Migrating from react-native-shimmer-placeholder 2.x

Replace the package, then remove the `LinearGradient` prop and the gradient package import. `createShimmerPlaceholder(LinearGradient)` still works but is deprecated; its argument is ignored.

```diff
- import LinearGradient from 'react-native-linear-gradient';
- import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder'
- const ShimmerPlaceHolder = createShimmerPlaceholder(LinearGradient)
+ import ShimmerPlaceHolder from '@mahesh-antroliya/react-native-shimmer-placeholder'
```

#### Connect more components

<p align="center">
<img src="https://github.com/mahesh-antroliya/react-native-shimmer-placeholder/blob/master/facebook-load-data.gif?raw=true">
</p>

```jsx
import ShimmerPlaceholder from '@mahesh-antroliya/react-native-shimmer-placeholder'

const FacebookContent = () => {

  // Handle animation
  const avatarRef = React.createRef()
  const firstLineRef = React.createRef()
  const secondLineRef = React.createRef()
  const thirdLineRef = React.createRef()

  React.useEffect(() => {
    const facebookAnimated = Animated.stagger(
      400,
      [
        avatarRef.current.getAnimated(),
        Animated.parallel([
          firstLineRef.current.getAnimated(),
          secondLineRef.current.getAnimated(),
          thirdLineRef.current.getAnimated()
        ])
      ]
    );
    Animated.loop(facebookAnimated).start();
  }, [])

  return (
    <View>
      <View style={{ flexDirection: "row" }}>
        <ShimmerPlaceholder
          ref={avatarRef}
          stopAutoRun
        />
        <View style={{ justifyContent: "space-between" }}>
          <ShimmerPlaceholder
            ref={firstLineRef}
            stopAutoRun
          />
          <ShimmerPlaceholder
            ref={secondLineRef}
            stopAutoRun
          />
          <ShimmerPlaceholder
            ref={thirdLineRef}
            stopAutoRun
          />
        </View>
      </View>
    </View>
  )
}
```

More Detail see [this](https://github.com/mahesh-antroliya/react-native-shimmer-placeholder/blob/master/example/App.js)

#### Run the example

The example is an Expo app that uses the library source in `lib/` directly:

```bash
cd example
yarn install
npx expo run:ios   # or: npx expo run:android
```

### Props

| Prop                         | Description                                                                                            | Type      | Default                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------ | --------- | ------------------------------------------------- |
| **`visible`**                | Visible child components                                                                               | boolean   | false                                             |
| **`style`**                  | Container Style                                                                                        | Style     | `{backgroundColor: '#ebebeb',overflow: 'hidden'}` |
| **`shimmerStyle`**           | Shimmer Style only                                                                                     | Style     | {}                                                |
| **`contentStyle`**           | Content Style when visible                                                                             | Style     | {}                                                |
| **`location`**               | Locations of shimmer                                                                                   | number[]  | *[0.3, 0.5, 0.7]*                                   |
| **`width`**                  | Width of row                                                                                           | number    | 200                                               |
| **`duration`**               | Duration of shimmer over a row                                                                         | number    | 1000                                              |
| **`height`**                 | Height of row                                                                                          | number    | 15                                                |
| **`shimmerWidthPercent`**    | Percent of shimmer width                                                                               | number    | 1.0                                               |
| **`isReversed`**             | Reverse direction of animation                                                                         | boolean   | `false`                                           |
| **`stopAutoRun`**            | Stop running shimmer animation at beginning                                                            | boolean   | `false`                                           |
| **`isInteraction`**          | Defines whether or not the shimmer animation creates an interaction handle on the `InteractionManager` | boolean   | `true`                                            |
| **`shimmerColors`**          | Colors of the shimmer.                                                                                 | string[]  | *['#ebebeb', '#c5c5c5', '#ebebeb']*                 |
| **`containerProps`**         | Props passed to the outermost View                                                                     | ViewProps | undefined                                         |
| **`shimmerContainerProps`**  | Props passed to the View which contains the loading animation                                          | ViewProps | undefined                                         |
| **`childrenContainerProps`** | Props passed to the View which contains the children                                                   | ViewProps | undefined                                         |

### Methods
| Method            | Description                 | Type     |
| ----------------- | --------------------------- | -------- |
| **`getAnimated`** | get Animated of Placeholder | Animated |

### Contribute

Welcome help me to build this awesome lib.

### License

[MIT](https://github.com/mahesh-antroliya/react-native-shimmer-placeholder/blob/master/LICENSE)
