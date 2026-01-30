import { StyleSheet, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { s, vs } from 'react-native-size-matters';

const AppButton = ({ onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text style={styles.text}>Save</Text>
    </TouchableOpacity>
  )
}

export default AppButton;

const styles = StyleSheet.create({
    container: {
        height: vs(30),
        width: s(100),
        backgroundColor: '#007AFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: vs(8),
    },
    text: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: vs(14),
    }
})