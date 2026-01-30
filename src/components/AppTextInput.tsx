import { StyleSheet, TextInput, View } from "react-native";
import React from "react";
import { vs, s } from "react-native-size-matters";

const AppTextInput = ({
  value,
  onChangeText,
  placeholder,
  keyboardType,
  ...otherProps
}) => {
  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        {...otherProps}
      />
    </View>
  );
};

export default AppTextInput;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: vs(35),
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: s(8),
    paddingHorizontal: s(10),
    marginBottom: vs(10),
    justifyContent: "center",
    backgroundColor: "#EEEFEE",
  },
});
