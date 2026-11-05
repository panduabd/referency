import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter 
} from '../ui/dialog';
import { Button } from '../ui/button';
import { RiAlertLine, RiRefreshLine } from '@remixicon/react';

interface ResetDataModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResetDataModal: React.FC<ResetDataModalProps> = ({ isOpen, onClose }) => {
  const { resetDemoData } = useAppStore();

  const handleConfirmReset = () => {
    resetDemoData();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent onClose={onClose}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-sm text-neutral-900">
            <RiAlertLine className="w-4 h-4 text-amber-500" />
            <span>Reset Demo Data</span>
          </DialogTitle>
        </DialogHeader>

        <div className="py-3 text-xs text-neutral-500 space-y-1.5 leading-relaxed">
          <p>
            Semua perubahan lokal, sync Instagram, brand baru, dan referensi internal admin akan dikembalikan ke kondisi awal bawaan prototype.
          </p>
          <p className="text-neutral-700 font-medium">
            Data pengguna publik Referency tidak akan terpengaruh.
          </p>
        </div>

        <DialogFooter>
          <Button variant="outline" size="sm" onClick={onClose}>
            Batal
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleConfirmReset}
            className="gap-1.5"
          >
            <RiRefreshLine className="w-3.5 h-3.5" />
            <span>Reset Sekarang</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
