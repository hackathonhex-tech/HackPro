import React, { useState } from 'react';
import { scanParticipantTicket } from '../../services/api';
import Button from '../atoms/Button';
import { CheckCircle2, Loader2, Sparkles } from 'lucide-react';

export default function ScannerSimulator() {
  const [loading, setLoading] = useState(false);
  const [index, setIndex] = useState(0);
  const [participant, setParticipant] = useState({
    participantName: 'Aarav Sharma',
    college: 'IIT Madras • Computer Science',
    teamName: 'Team NeuralForge #402',
    track: 'FinTech & Smart Contracts',
    kitAuthorized: true,
  });

  const handleScan = async () => {
    setLoading(true);
    const nextIdx = index + 1;
    setIndex(nextIdx);

    const res = await scanParticipantTicket(nextIdx);
    if (res && res.data) {
      setParticipant(res.data);
    }
    setLoading(false);
  };

  return (
    <div className="card-soft p-6 sm:p-8">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-400" />
          <span className="w-3 h-3 rounded-full bg-amber-400" />
          <span className="w-3 h-3 rounded-full bg-emerald-400" />
          <span className="text-xs text-slate-500 font-medium ml-2">Ground Desk Check-in Console v3.4</span>
        </div>
        <span className="text-xs text-slate-600 flex items-center font-medium">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 mr-2" />
          {loading ? 'Reading Scanner Sensor...' : 'Camera Ready & Synced'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* QR Code Pass Display - Replaced simulation with clean QR image */}
        <div className="w-full min-h-[260px] bg-slate-50/80 rounded-2xl border border-slate-200/90 p-5 flex flex-col items-center justify-center shadow-inner">
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-md flex flex-col items-center">
            <img
              src="/attendee-qr.svg"
              alt="Attendee Fast-Track Entry QR Code"
              className="w-40 h-40 object-contain rounded-lg"
            />
            <div className="mt-2 text-center">
              <span className="text-[11px] font-bold text-slate-800 tracking-wider">
                ENTRY PASS #{participant.teamName.split('#')[1] || '402'}
              </span>
              <p className="text-[9px] text-slate-400 font-medium">Scan with camera or mobile app</p>
            </div>
          </div>
        </div>

        {/* Participant Credential Badge */}
        <div>
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 transition-all duration-300">
            <div className="text-[11px] text-primary font-semibold tracking-wide flex items-center justify-between">
              <span>DIGITAL CREDENTIAL DETECTED</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <h4 className="text-lg font-bold text-slate-900 mt-1">{participant.participantName}</h4>
            <p className="text-xs text-slate-500">{participant.college}</p>

            <div className="mt-4 pt-4 border-t border-slate-200 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Assigned Team:</span>
                <span className="text-primary font-semibold">{participant.teamName}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Track:</span>
                <span className="text-slate-800 font-medium">{participant.track}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Kit Authorization:</span>
                <span className="text-emerald-600 font-semibold">Verified & Issued</span>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <Button
              variant="primary"
              fullWidth
              onClick={handleScan}
              disabled={loading}
              className="font-semibold shadow-md shadow-primary/20"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white mr-2" />
                  Verifying Attendee...
                </>
              ) : (
                'Simulate Badge Scan (Test API)'
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
