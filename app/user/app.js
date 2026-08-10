import "abort-controller/polyfill"; // 다른 모듈보다 먼저 로드해야 한다.
import StartScreen from "./start";


export default function App() {
  return <StartScreen />;
}
