import { getUser } from '../lib/auth'
import Toggle from '../components/Toggle'
import Badge from '../components/Badge'
import { Card, Title, Purple } from '../components/Section'

export default function SettingsAccount(){
  const user = getUser()
  return (
    <>
      <Card>
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold">Settings</h2>
          <Badge color="outline">Account</Badge>
          <div className="ml-auto text-sm text-slate-400">Back to dashboard</div>
        </div>
      </Card>

      <Card>
        <div className="font-semibold mb-3">Account</div>
        <div className="grid md:grid-cols-2 gap-4">
          <Purple className="p-4 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-medium">Profile</div>
                <div className="text-xs text-white/70">Name and email used across the app</div>
              </div>
              <button className="btn-ghost">Edit</button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs">Full name</div>
                <div className="input mt-1">{user?.name || 'Name'}</div>
              </div>
              <div>
                <div className="text-xs">Email</div>
                <div className="input mt-1">{user?.email || 'Email'}</div>
              </div>
            </div>
          </Purple>
          <Purple className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Default Notifications</div>
                <div className="text-xs text-white/70">Manage alerts for price changes and weekly summaries</div>
              </div>
              <Toggle />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-black/20 rounded-xl p-3">
                <div className="font-medium">Price drops</div>
                <div className="text-xs text-white/70">AI-detected savings on saved items</div>
              </div>
              <div className="bg-black/20 rounded-xl p-3">
                <div className="font-medium">Email summaries</div>
                <div className="text-xs text-white/70">Weekly digest of best new deals</div>
              </div>
            </div>
          </Purple>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <Purple className="p-4">
            <div className="font-medium mb-2">Preferred Price Sources</div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex gap-2 flex-wrap">
                {['Amazon','BestBuy','Walmart','Target','Newegg'].map(s=> (
                  <Badge key={s} color="outline" className="bg-black/50">{s}</Badge>
                ))}
              </div>
              <button className="btn-ghost">Reorder</button>
            </div>
          </Purple>
          <Purple className="p-4 space-y-3">
            <div className="font-medium">Privacy</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center justify-between bg-black/20 rounded-xl px-3 py-2">
                <div>Use search history</div>
                <Toggle />
              </div>
              <div className="flex items-center justify-between bg-black/20 rounded-xl px-3 py-2">
                <div>Use saved deals</div>
                <Toggle checked />
              </div>
            </div>
          </Purple>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <Purple className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-medium">Appearance</div>
              <button className="btn-ghost">Toggle theme</button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs">Theme</div>
                <div className="input mt-1">System</div>
              </div>
              <div>
                <div className="text-xs">Density</div>
                <div className="input mt-1">Comfortable</div>
              </div>
            </div>
          </Purple>
          <Purple className="p-4 space-y-3">
            <div className="font-medium">Danger Zone</div>
            <div className="flex gap-2">
              <button className="btn bg-rose-600 hover:bg-rose-700 text-white">Delete account</button>
              <button className="btn-ghost">Sign out</button>
            </div>
          </Purple>
        </div>

        <div className="flex items-center justify-end gap-2 mt-4">
          <button className="btn-ghost">Reset</button>
          <button className="btn-primary">Save changes</button>
        </div>
      </Card>
    </>
  )
}
