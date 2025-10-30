import { StatusBar } from 'expo-status-bar'; // third party package 상태바 관련
import { StyleSheet, Text, View } from 'react-native';
import LayoutTest from './LayoutTest';

export default function App() {
  return <LayoutTest />;
  // return (
  //   <View style={styles.container}>
  //     <Text style={styles.text}>HELLOO!</Text>
  //     {/* 상태바 색상이나 스타일 지정 가능 */}
  //     <StatusBar style="auto" />  
  //   </View>
  // );
}
// 오브젝트일 뿐 그냥 오브젝트 생성처럼 해도 되지만, 
// StyleSheet.create를 사용하는게 자동완성도 되고 편함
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
