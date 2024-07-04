export default {
  value: {
    type: String,
    required: true,
    default: '',
  },
  size: {
    type: [Number, String],
    default: 100,
  },
  logo: {
    type: String,
    default: '',
  },
  logoSize: {
    type: [Number, String],
    default: 30,
  },
  logoPadding: {
    type: [Number, String],
    default: 5,
  },
  colorDark: {
    type: String,
    default: '#000000',
  },
  colorLight: {
    type: String,
    default: '#ffffff',
  },
  correctLevel: {
    type: [Number, String],
    default: 2,
  },
}
