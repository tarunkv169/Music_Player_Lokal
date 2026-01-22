import { StyleSheet, Text, View } from "react-native";
import React from "react";
import className from 'twrnc'

const index = () => {
  return (
    <View style={className`bg-red-500 flex-1`}>
      <Text>Songs</Text>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({});
