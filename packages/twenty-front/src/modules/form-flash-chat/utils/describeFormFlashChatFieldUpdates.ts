import { doNotTranslate } from 'twenty-shared/i18n';
import { isNonEmptyArray } from 'twenty-shared/utils';

import { type FormFlashChatFieldUpdateOutcome } from '@/form-flash-chat/types/FormFlashChatFieldUpdateOutcome';

const describeFieldUpdate = ({
  fieldName,
  status,
}: Pick<FormFlashChatFieldUpdateOutcome, 'fieldName' | 'status'>): string =>
  status === 'APPLIED'
    ? doNotTranslate(`${fieldName} applied`)
    : doNotTranslate(`${fieldName} rejected, the person had edited it`);

export const describeFormFlashChatFieldUpdates = (
  fieldUpdates: Pick<FormFlashChatFieldUpdateOutcome, 'fieldName' | 'status'>[],
): string =>
  isNonEmptyArray(fieldUpdates)
    ? doNotTranslate(
        `[Form updates: ${fieldUpdates.map(describeFieldUpdate).join('; ')}]`,
      )
    : '';
