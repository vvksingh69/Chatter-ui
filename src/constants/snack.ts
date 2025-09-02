import { makeVar } from '@apollo/client';
import { SnackMessage } from '../interface/snack-message.interface';

export const snackVar = makeVar<SnackMessage | undefined>(undefined);
