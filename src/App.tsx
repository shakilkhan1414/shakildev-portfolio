import { profile } from './content'

export default function App() {
  return (
    <main className="grid min-h-dvh place-items-center">
      <h1 className="text-gradient text-5xl font-bold">{profile.name}</h1>
    </main>
  )
}
