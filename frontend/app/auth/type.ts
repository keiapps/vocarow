import { AuthSchemaField, AuthSchemaFieldErrors } from '@/lib/zod/auth';
import { FormState } from '@/types/form-state';

import { AUTH_TABS } from './const';

export type AuthTab = (typeof AUTH_TABS)[keyof typeof AUTH_TABS];

export type AuthFormState = FormState<AuthSchemaField, AuthSchemaFieldErrors>;
