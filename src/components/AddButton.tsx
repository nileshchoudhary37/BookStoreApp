import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import { s, vs } from "react-native-size-matters";

const AddButton = ({onPress}) => {
 
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <TouchableOpacity style={styles.buttonAdd} onPress={onPress}>
        <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 24 }}>
          +
        </Text>
      </TouchableOpacity>
    </View>
  );

};


export default AddButton;

const styles = StyleSheet.create({
  buttonAdd: {
    position: "absolute",
    bottom: vs(30),
    left: "50%",
    width: s(60),
    height: s(60),
    borderRadius: s(30),
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    transform: [{ translateX: -s(30) }],
  },
  // container removed, not needed
});
