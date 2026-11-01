import { signIn, signUp } from '@/app/auth/action';
import { Main } from '@/components/main';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { AuthCard } from './components/auth-card';
import { AUTH_TABS, IS_SIGN_UP_ENABLED } from './const';

/**
 * Auth page
 */
export default function AuthPage() {
  return (
    <Main className="flex items-center justify-center">
      <div className="w-full max-w-sm">
        <Tabs defaultValue={AUTH_TABS.signIn} className="w-full">
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value={AUTH_TABS.signIn}>Sign In</TabsTrigger>
            <TabsTrigger value={AUTH_TABS.signUp} disabled={!IS_SIGN_UP_ENABLED}>
              Sign Up
            </TabsTrigger>
          </TabsList>
          <TabsContent value={AUTH_TABS.signIn}>
            <AuthCard tab={AUTH_TABS.signIn} action={signIn} />
          </TabsContent>
          <TabsContent value={AUTH_TABS.signUp}>
            <AuthCard tab={AUTH_TABS.signUp} action={signUp} />
          </TabsContent>
        </Tabs>
      </div>
    </Main>
  );
}
