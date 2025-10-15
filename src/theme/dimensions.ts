import {Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

const dims = {
  windowWidth: width,
  windowHeight: height,
  padding: Math.round(width * 0.04),
  spacingSmall: Math.round(width * 0.02),
  avatarSize: Math.round(width * 0.15),
  bigImage: Math.round(width * 0.5),
  borderRadius: 12,
  fontSmall: Math.round(width * 0.035),
  fontLarge: Math.round(width * 0.045),
  fontXLarge: Math.round(width * 0.06),
};

export default dims;
