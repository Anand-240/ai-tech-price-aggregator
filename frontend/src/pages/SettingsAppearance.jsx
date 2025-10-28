import Toggle from '../components/Toggle'
import Badge from '../components/Badge'
import { Card, Title, Purple } from '../components/Section'

export default function SettingsAppearance(){
  return (
    <>
      <Card>
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold">Settings</h2>
          <Badge color="outline">Appearance</Badge>
          <div className="ml-auto text-sm text-slate-400">Back to settings</div>
        </div>
      </Card>

      <Card className="space-y-6">
        <Title>Theme</Title>
        <div className="grid md:grid-cols-2 gap-4">
          <Purple className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Color mode</div>
                <div className="text-xs text-white/70">Auto adapts to your system preference</div>
              </div>
              <Badge color="outline" className="bg-black/50">System</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Light</div>
                <div className="text-xs text-white/70">Bright, high contrast</div>
              </div>
              <Toggle />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Dark</div>
                <div className="text-xs text-white/70">Dim, better for low light</div>
              </div>
              <Toggle checked />
            </div>
          </Purple>
          <Purple className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Accent style</div>
                <div className="text-xs text-white/70">Pick an accent vibe for highlights</div>
              </div>
              <Badge color="outline" className="bg-black/50">Default</Badge>
            </div>
            <div className="flex gap-2">
              {['#6c48ff','#10b981','#f59e0b','#ef4444','#06b6d4','#a855f7'].map(c=> (
                <span key={c} className="h-7 w-12 rounded-xl border border-white/20" style={{background:c}} />
              ))}
            </div>
            <div className="flex gap-2">
              <button className="btn-ghost">Accent preview</button>
              <button className="btn-ghost">Reset</button>
              <button className="btn-primary">Apply</button>
            </div>
          </Purple>
        </div>
      </Card>

      <Card className="space-y-6">
        <Title>Density & typography</Title>
        <div className="grid md:grid-cols-2 gap-4">
          <Purple className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Interface density</div>
                <div className="text-xs text-white/70">Compact or comfortable spacing</div>
              </div>
              <Badge color="outline" className="bg-black/50">Comfortable</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Base font size</div>
                <div className="text-xs text-white/70">Affects most UI text</div>
              </div>
              <Badge color="outline" className="bg-black/50">14 px</Badge>
            </div>
          </Purple>
          <Purple className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-medium">High contrast</div>
              <Toggle />
            </div>
            <div className="flex items-center justify-between">
              <div className="font-medium">Reduce motion</div>
              <Toggle />
            </div>
          </Purple>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <div className="font-semibold mb-2">Navigation layout</div>
          <Purple className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Sidebar position</div>
                <div className="text-xs text-white/70">Move sidebar left or right</div>
              </div>
              <Badge color="outline" className="bg-black/50">Left</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Navbar style</div>
                <div className="text-xs text-white/70">Solid or translucent</div>
              </div>
              <Badge color="outline" className="bg-black/50">Solid</Badge>
            </div>
          </Purple>
        </Card>
        <Card>
          <div className="font-semibold mb-2">Cards & visuals</div>
          <Purple className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-medium">Show product images</div>
              <Toggle />
            </div>
            <div className="flex items-center justify-between">
              <div className="font-medium">Card corners</div>
              <Badge color="outline" className="bg-black/50">Medium</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="font-medium">Shadow depth</div>
              <Badge color="outline" className="bg-black/50">Subtle</Badge>
            </div>
          </Purple>
        </Card>
      </div>

      <div className="flex items-center justify-end gap-2 mt-2">
        <button className="btn-ghost">Discard</button>
        <button className="btn-primary">Save changes</button>
      </div>
    </>
  )
}
