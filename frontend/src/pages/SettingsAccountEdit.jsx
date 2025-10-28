import Toggle from '../components/Toggle'
import Badge from '../components/Badge'
import { Card, Purple } from '../components/Section'

export default function SettingsAccountEdit(){
  return (
    <>
      <Card>
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold">Settings</h2>
          <Badge color="outline">Edit Account</Badge>
          <div className="ml-auto text-sm text-slate-400">Back to settings</div>
        </div>
      </Card>

      <Card>
        <div className="grid lg:grid-cols-2 gap-4">
          <Purple className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img className="h-12 w-12 rounded-full object-cover" src="https://i.pravatar.cc/96?img=3" alt="avatar"/>
                <div>
                  <div className="font-medium">Alex Johnson</div>
                  <div className="text-xs text-white/70">alex@example.com</div>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="btn-ghost">Change photo</button>
                <button className="btn-ghost">Remove</button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs">Full name</div>
                <div className="input mt-1">Alex Johnson</div>
              </div>
              <div>
                <div className="text-xs">Email</div>
                <div className="input mt-1">alex@example.com</div>
              </div>
              <div>
                <div className="text-xs">Company (optional)</div>
                <div className="input mt-1">—</div>
              </div>
              <div>
                <div className="text-xs">Country/Region</div>
                <div className="input mt-1">United States</div>
              </div>
            </div>

            <div className="bg-black/20 rounded-xl p-3 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Password</div>
                  <div className="text-xs text-white/70">Update regularly to keep your account secure</div>
                </div>
                <button className="btn-ghost">Change password</button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="input">••••••••</div>
                <div className="input">Create a strong password</div>
                <div className="input">Re-enter new password</div>
                <div className="flex items-center justify-between bg-black/30 rounded-md px-3 py-2">
                  <div>Two-factor authentication</div>
                  <Badge color="outline" className="bg-black/50">Off</Badge>
                </div>
              </div>
            </div>

            <div className="bg-black/20 rounded-xl p-3 space-y-3">
              <div className="font-medium">Contact preferences</div>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center justify-between bg-black/20 rounded-xl px-3 py-2">
                  <div>Product updates</div>
                  <Toggle />
                </div>
                <div className="flex items-center justify-between bg-black/20 rounded-xl px-3 py-2">
                  <div>Security alerts</div>
                  <Toggle checked />
                </div>
              </div>
              <div className="flex gap-2 justify-end">
                <button className="btn-ghost">Discard</button>
                <button className="btn-primary">Save profile</button>
              </div>
            </div>

            <div className="bg-black/20 rounded-xl p-3 space-y-3">
              <div className="font-medium">Connected accounts</div>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center justify-between bg-black/20 rounded-xl px-3 py-2">
                  <div>Email & Password</div>
                  <Badge color="outline" className="bg-black/50">Enabled</Badge>
                </div>
                <div className="flex items-center justify-between bg-black/20 rounded-xl px-3 py-2">
                  <div>GitHub</div>
                  <button className="btn-ghost">Connect</button>
                </div>
              </div>
            </div>
          </Purple>
        </div>
      </Card>
    </>
  )
}
