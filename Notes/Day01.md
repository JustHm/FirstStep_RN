# Day 01 정리

## View - 진입점
```tsx
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>HELLOO!</Text>
      {/* 상태바 색상이나 스타일 지정 가능 */}
      <StatusBar style="auto" />  
    </View>
  );
}
```
- HTML 작성처럼 Tag를 사용함
- 하지만, RN에 사용되는 Tag는 컴포넌트로 지정된걸 사용해야함
- 현재버전은 기본적인 컴포넌트만 있음
  - 컴포넌트는 화면에 렌더되는 항목 (View, Text ...)
- 추가적인게 필요하다면 Third-party package를 사용
- [RN Directory](https://reactnative.directory/popular)

## StyleSheet생성 
```tsx
const styles = StyleSheet.create({
  container: { // 내부 값을 태그에 style={...} 안에 넣어줘도 동작하긴 함
    flex: 1,
    backgroundColor: '#red',
    alignItems: 'center',
    justifyContent: 'center',
    // border는 안됨. 안되는 css 속성이 있음.
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  }
});
```

- CSS 문법을 따름.
- 직접 컴포넌트 안에 작성도 가능. (재사용을 위해서는 위 방식이 적합해보임) 
- Web CSS에서 사용되는 모든 문법이 가능하진 않음 (EX-border 안됌)

## Layout System
- RN은 Flexbox를 사용함 (웹과 거의 같은 방식 몇가지 빼면)
- 