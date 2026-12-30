import { useTranslations } from 'use-intl';

import { Button, Dialog, DialogClose, FormField, Input } from '@bazaro/ui';

import { SettingsSection } from '../../../../templates';
import { useDeleteAccount } from './DeleteAccount.hook';

export function DeleteAccount({ nickname }: { nickname: string }) {
  const t = useTranslations('account');
  const {
    isDialogOpen,
    changeDialogOpen,
    confirmation,
    setConfirmation,
    isConfirmed,
    isDeleting,
    submit,
  } = useDeleteAccount(nickname);

  return (
    <SettingsSection
      title={t('deleteAccount.title')}
      description={t('deleteAccount.description')}
      isDanger
    >
      <Button variant="danger" className="rounded-lg" onClick={() => changeDialogOpen(true)}>
        {t('deleteAccount.submit')}
      </Button>
      <Dialog
        open={isDialogOpen}
        onOpenChange={changeDialogOpen}
        title={t('deleteAccount.dialogTitle')}
        description={t('deleteAccount.dialogDescription')}
      >
        <form noValidate onSubmit={submit} className="mt-6 grid gap-6">
          <FormField label={t('deleteAccount.confirmLabel', { nickname })}>
            <Input
              name="confirmation"
              type="text"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
            />
          </FormField>
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <DialogClose asChild>
              <Button type="button" variant="outline" className="rounded-lg">
                {t('cancel')}
              </Button>
            </DialogClose>
            <Button
              type="submit"
              variant="danger"
              disabled={!isConfirmed}
              isLoading={isDeleting}
              className="rounded-lg"
            >
              {t('deleteAccount.confirm')}
            </Button>
          </div>
        </form>
      </Dialog>
    </SettingsSection>
  );
}
