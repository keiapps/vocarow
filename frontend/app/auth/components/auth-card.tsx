'use client';

import { Label } from '@radix-ui/react-label';
import { useActionState } from 'react';

import { AppLink } from '@/components/app-link';
import { ErrorMessage } from '@/components/error-message';
import { Form } from '@/components/form';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { AUTH_FIELD } from '@/lib/zod/auth';

import { AUTH_TABS, INITIAL_AUTH_FORM_STATE } from '../const';
import { AuthFormState, AuthTab } from '../type';

type Props = {
  tab: AuthTab;
  action: (prevState: AuthFormState, formData: FormData) => Promise<AuthFormState>;
};

export function AuthCard({ tab, action }: Props) {
  const [formState, formAction, isPending] = useActionState(action, INITIAL_AUTH_FORM_STATE);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">
          {tab === AUTH_TABS.signIn ? 'Sign In to your account' : 'Create a new account'}
        </CardTitle>
        <CardDescription className="text-center">
          {tab === AUTH_TABS.signIn
            ? 'Enter your email and password to sign in'
            : 'Create a new account by entering your email and password'}
        </CardDescription>
      </CardHeader>
      <Form action={formAction}>
        <CardContent>
          <div className="flex flex-col gap-6">
            <div className="grid gap-1">
              <Label htmlFor={AUTH_FIELD.email}>Email</Label>
              <Input
                id={AUTH_FIELD.email}
                type={AUTH_FIELD.email}
                name={AUTH_FIELD.email}
                placeholder="your.email@example.com"
                defaultValue={formState.field?.email}
              />
              <ErrorMessage message={formState.fieldErrors?.email} />
            </div>
            <div className="grid gap-1">
              <div className="flex items-center">
                <Label htmlFor={AUTH_FIELD.password}>Password</Label>
                {tab === AUTH_TABS.signIn && (
                  // TODO: implement forgot password page
                  <AppLink href="#" className="ml-auto inline-block text-sm">
                    Forgot your password?
                  </AppLink>
                )}
              </div>
              <Input
                id={AUTH_FIELD.password}
                type={AUTH_FIELD.password}
                name={AUTH_FIELD.password}
              />
              <ErrorMessage message={formState.fieldErrors?.password} />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-2 mt-4">
          <ErrorMessage message={formState.commonErrorMessage} />
          <Button type="submit" className="w-full" disabled={isPending}>
            {tab === AUTH_TABS.signIn
              ? isPending
                ? 'Signing In...'
                : 'Sign In'
              : isPending
                ? 'Signing Up...'
                : 'Sign Up'}
          </Button>
        </CardFooter>
      </Form>
    </Card>
  );
}
