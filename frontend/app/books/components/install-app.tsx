'use client';

import { Download, Share } from 'lucide-react';
import { useState, useSyncExternalStore } from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

// The platform never changes while the page is open, so there is nothing to subscribe to
const subscribe = () => () => {};

const canAddToHomeScreen = () => {
  // iPadOS reports itself as a Mac, so it is told apart by its touch screen
  const isIos =
    /iPhone|iPad/.test(navigator.userAgent) ||
    (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1);
  const isInstalled =
    window.matchMedia('(display-mode: standalone)').matches ||
    ('standalone' in navigator && navigator.standalone === true);

  return isIos && !isInstalled;
};

export function InstallApp() {
  const [isOpen, setIsOpen] = useState(false);
  const isVisible = useSyncExternalStore(subscribe, canAddToHomeScreen, () => false);

  if (!isVisible) return null;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline">
          <Download />
          Install App
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Install Vocarow</DialogTitle>
          <DialogDescription>
            iOS installs apps from the browser menu, so this takes a few taps.
          </DialogDescription>
        </DialogHeader>
        <ol className="grid list-inside list-decimal gap-2 text-sm">
          <li>Open this page in Safari.</li>
          <li>
            Tap the Share button <Share className="inline size-4 align-text-bottom" aria-hidden />.
            If you do not see it, tap the &quot;...&quot; button first.
          </li>
          <li>Tap &quot;Add to Home Screen&quot;, then tap &quot;Add&quot;.</li>
        </ol>
        <DialogFooter>
          <Button type="button" onClick={() => setIsOpen(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
