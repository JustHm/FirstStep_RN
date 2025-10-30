// import React from "react"
import { View } from 'react-native';

const LayoutTest = () => ( 
    //원래 flex기 때문에 display:flex 안해줘도 됨
    // 기본값은 Column임
    // 너비, 높이 기반으로는 UI를 배치하지 않을거임 (대부분은)
//   <View style={{flexDirection: 'row'}}>
//     <View style={{ width: 100, height: 200, backgroundColor: 'tomato' }} />
//     <View style={{ width: 100, height: 200, backgroundColor: 'teal' }} />
//     <View style={{ width: 100, height: 200, backgroundColor: 'orange' }} />
//   </View>

// 대신 이렇게 비율로 설정하면 됌 (최상위 뷰의 비율도 설정해야함)
    <View style={{ flex: 1 }}>
        <View style={{ flex: 1, backgroundColor: 'tomato' }} />
        <View style={{ flex: 2, backgroundColor: 'teal' }} />
        <View style={{ flex: 3, backgroundColor: 'orange' }} />
    </View>
    
);
export default LayoutTest;
