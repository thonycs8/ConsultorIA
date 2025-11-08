
import React, { useState, useCallback } from 'react';
import { BusinessArea } from './types';
import getBusinessAdvice from './services/geminiService';
import Spinner from './components/Spinner';
import ResultDisplay from './components/ResultDisplay';
import Icon from './components/Icon';

const App: React.FC = () => {
  const [url, setUrl] = useState<string>('https://missaodesign.com');
  const [selectedArea, setSelectedArea] = useState<BusinessArea>(BusinessArea.Estrategia);
  const [question, setQuestion] = useState<string>('Onde devo focar para melhorar meu negócio? Analise o core business e sugira melhorias.');
  
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string>('');

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) {
      setError("Por favor, insira a URL do seu negócio.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult('');

    try {
      const advice = await getBusinessAdvice(url, selectedArea, question);
      setResult(advice);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Ocorreu um erro inesperado.");
      }
    } finally {
      setLoading(false);
    }
  }, [url, selectedArea, question]);

  const ICONS = {
    lightbulb: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75 0 4.023 2.44 7.443 5.833 8.944.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.36.513-2.858-1.135-2.858-1.135-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.03 1.595 1.03 2.688 0 3.848-2.338 4.695-4.566 4.942.359.308.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A9.753 9.753 0 0021.75 12C21.75 6.615 17.385 2.25 12 2.25z",
    link: "M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244",
    sparkles: "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.25 12l.813-2.846a2.25 2.25 0 00-1.54-1.54L14.67 6.75l.813 2.846a2.25 2.25 0 001.54 1.54l2.846.813-2.846.813a2.25 2.25 0 00-1.54 1.54L14.67 17.25l-.813-2.846a2.25 2.25 0 00-1.54-1.54L9.33 12.75l.813-2.846a2.25 2.25 0 001.54-1.54l2.846-.813-2.846-.813a2.25 2.25 0 00-1.54-1.54L12.33 3.75l.813 2.846a2.25 2.25 0 001.54 1.54l2.846.813z"
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans p-4 sm:p-6 lg:p-8">
      <main className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-sky-500">
            Consultor de Negócios IA
          </h1>
          <p className="mt-2 text-lg text-slate-400">
            Receba insights estratégicos para alavancar sua empresa.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-8 bg-slate-800/50 p-6 rounded-xl shadow-lg border border-slate-700">
          <div className="space-y-4">
            <div>
              <label htmlFor="url" className="block text-sm font-medium text-slate-300 mb-2">
                URL do Negócio
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Icon path={ICONS.link} className="h-5 w-5 text-slate-500" />
                </div>
                <input
                  type="url"
                  id="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://suaempresa.com"
                  className="block w-full rounded-md border-0 bg-slate-700 py-2.5 pl-10 text-slate-200 ring-1 ring-inset ring-slate-600 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-teal-500 sm:text-sm"
                  required
                />
              </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                    Área de Foco
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {Object.values(BusinessArea).map((area) => (
                        <button
                            key={area}
                            type="button"
                            onClick={() => setSelectedArea(area)}
                            className={`p-3 text-sm font-semibold rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-teal-500
                            ${selectedArea === area ? 'bg-teal-500 text-white shadow-md' : 'bg-slate-700 hover:bg-slate-600'}`}
                        >
                            {area}
                        </button>
                    ))}
                </div>
            </div>

            <div>
              <label htmlFor="question" className="block text-sm font-medium text-slate-300 mb-2">
                Sua Pergunta
              </label>
              <textarea
                id="question"
                rows={3}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="block w-full rounded-md border-0 bg-slate-700 py-2 px-3 text-slate-200 shadow-sm ring-1 ring-inset ring-slate-600 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-teal-500 sm:text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-x-2 rounded-md bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Icon path={ICONS.sparkles} className="h-5 w-5" />
              {loading ? 'Analisando...' : 'Gerar Consultoria'}
            </button>
          </div>
        </form>

        <div className="mt-10">
          {loading && <Spinner />}
          {error && <div className="text-red-400 bg-red-900/50 p-4 rounded-md text-center">{error}</div>}
          {result && <ResultDisplay content={result} />}
        </div>
      </main>
    </div>
  );
};

export default App;
