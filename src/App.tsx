import { ImageViewer } from './components/ImageViewer';

function App() {
  return (
    <div className="fixed inset-0 bg-white dark:bg-black overflow-hidden">
      <main className="w-full h-full">
        <ImageViewer src="/cool.svg" />
      </main>
    </div>
  )
}

export default App;
