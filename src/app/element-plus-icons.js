import {
  Monitor,
  Fold,
  Expand,
  Setting,
  Lock,
  Menu,
  Brush,
  Select,
  CaretBottom,
  Close,
  BottomRight,
  FullScreen,
  SwitchButton,
  Refresh,
  Remove,
  DArrowLeft,
  DArrowRight,
  CircleClose,
  Delete,
  ArrowRight,
  Link,
} from '@element-plus/icons-vue'

export default function setupElIcons(app) {
  const IconsMap = {
    Monitor,
    Fold,
    Expand,
    Setting,
    Lock,
    Menu,
    Brush,
    Select,
    CaretBottom,
    Close,
    BottomRight,
    FullScreen,
    SwitchButton,
    Refresh,
    Remove,
    DArrowLeft,
    DArrowRight,
    CircleClose,
    Delete,
    ArrowRight,
    Link,
  }

  for (const [key, component] of Object.entries(IconsMap)) {
    app.component(key, component)
  }
}
