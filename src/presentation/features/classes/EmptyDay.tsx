import React from 'react';
import { Image, StyleSheet } from 'react-native';

import { Box, Text } from '@/presentation/theme';
import { strings } from '@/shared/strings/pt-BR';

import noClassesImage from '@/assets/images/no-classes.png';

export function EmptyDay() {
  return (
    <Box alignItems="center" marginTop="l">
      <Image source={noClassesImage} style={styles.image} resizeMode="cover" />
      <Text variant="fieldLabel" textAlign="center" marginTop="l">
        {strings.classes.emptyDay}
      </Text>
    </Box>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 328,
    height: 208,
  },
});
