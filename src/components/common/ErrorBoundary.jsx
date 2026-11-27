import { Component } from 'react';
import ErrorMessage from './ErrorMessage';

/** Перехоплює помилки рендеру, щоб одна зламана сторінка не «вбивала» весь сайт. */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('Помилка рендеру сторінки:', error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ error: null });
  };

  render() {
    if (this.state.error) {
      return (
        <div className="container page">
          <ErrorMessage
            title="Щось пішло не так"
            message="Не вдалося показати сторінку. Спробуйте ще раз або перезавантажте сайт."
            onRetry={this.handleReset}
          />
        </div>
      );
    }
    return this.props.children;
  }
}
