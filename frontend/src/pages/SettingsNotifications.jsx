import Toggle from '../components/Toggle'
import Badge from '../components/Badge'
import { Card, Title, Purple } from '../components/Section'

export default function SettingsNotifications(){
  return (
    <>
      <Card>
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold">Settings</h2>
          <Badge color="outline">Notifications</Badge>
          <div className="ml-auto text-sm text-slate-400">Back to settings</div>
        </div>
      </Card>

      <Card className="space-y-6">
        <Title>Notification preferences</Title>
        <Purple className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Price alerts</div>
              <div className="text-xs text-white/70">Instant alerts when tracked items drop in price</div>
            </div>
            <Toggle checked />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center justify-between bg-black/20 rounded-xl px-3 py-2">
              <div>Email</div>
              <Badge color="outline" className="bg-black/50">alex@example.com</Badge>
            </div>
            <div className="flex items-center justify-between bg-black/20 rounded-xl px-3 py-2">
              <div>Mobile push</div>
              <Badge color="outline" className="bg-black/50">Requires app installed</Badge>
            </div>
          </div>
        </Purple>

        <div className="grid md:grid-cols-2 gap-4">
          <Card>
            <div className="font-medium mb-2">Deal digests</div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs">Frequency</div>
                <div className="input mt-1">Daily</div>
              </div>
              <div>
                <div className="text-xs">Time window</div>
                <div className="input mt-1">8:00 AM – 10:00 AM</div>
              </div>
              <div>
                <div className="text-xs">Categories</div>
                <div className="input mt-1">Laptops, GPUs, Accessories</div>
              </div>
              <div>
                <div className="text-xs">Sources</div>
                <div className="input mt-1">Top vendors + Coupons</div>
              </div>
            </div>
          </Card>
          <Card>
            <div className="font-medium mb-2">Security & account</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center justify-between bg-slate-900/40 rounded-xl px-3 py-2 border border-slate-800">
                <div>Critical alerts</div>
                <Badge color="outline" className="bg-black/50 text-emerald-400 border-emerald-700">Required</Badge>
              </div>
              <div className="flex items-center justify-between bg-slate-900/40 rounded-xl px-3 py-2 border border-slate-800">
                <div>New sign-in</div>
                <Toggle />
              </div>
            </div>
          </Card>
        </div>

        <Card>
          <div className="font-medium mb-2">Email preferences</div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center justify-between bg-slate-900/40 rounded-xl px-3 py-2 border border-slate-800">
              <div>Product updates</div>
              <Toggle />
            </div>
            <div className="flex items-center justify-between bg-slate-900/40 rounded-xl px-3 py-2 border border-slate-800">
              <div>Beta programs</div>
              <Toggle />
            </div>
          </div>
        </Card>

        <Card>
          <div className="font-medium mb-2">Quiet hours</div>
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <div className="text-xs">From</div>
              <div className="input mt-1">10:00 PM</div>
            </div>
            <div>
              <div className="text-xs">To</div>
              <div className="input mt-1">7:00 AM</div>
            </div>
            <div>
              <div className="text-xs">Days</div>
              <div className="input mt-1">Mon – Fri</div>
            </div>
            <div>
              <div className="text-xs">Exceptions</div>
              <div className="input mt-1">Critical security</div>
            </div>
          </div>
        </Card>

        <div className="flex items-center justify-end gap-2">
          <button className="btn-ghost">Discard</button>
          <button className="btn-primary">Save changes</button>
        </div>
      </Card>
    </>
  )
}
