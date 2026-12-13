import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Une erreur inattendue est survenue.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F2E9] text-[#221512] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#D4AF37]/40 rounded-2xl p-8 text-center shadow-sm">
            <p className="font-arabic text-2xl text-[#7A0F1D] mb-2" dir="rtl">
              أشكيد
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#7A0F1D] mb-3">
              Interruption momentanée du service
            </h2>
            <p className="text-sm text-[#614E48] mb-6 leading-relaxed">
              Une erreur technique est survenue lors du chargement de cette section. Vous pouvez recharger la page pour reprendre votre navigation.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-[#7A0F1D] text-[#F7F2E9] text-sm font-medium rounded-lg hover:bg-[#5C0B15] transition-colors cursor-pointer"
            >
              Recharger la page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
