import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { useTranslations } from 'use-intl';

import { useToast } from '@bazaro/ui';

import { currentUserQuery, googleLinkUrl, oauthService } from '../../../../services';

const LINK_RESULT_PARAM = 'google';

function useLinkResultToast() {
  const t = useTranslations('account.connectedAccounts');
  const toast = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const linkResult = searchParams.get(LINK_RESULT_PARAM);
  const shownLinkResult = useRef<string | null>(null);

  useEffect(() => {
    if (!linkResult || shownLinkResult.current === linkResult) return;

    shownLinkResult.current = linkResult;

    if (linkResult === 'linked') toast.success(t('linked'));
    else if (linkResult === 'accountInUse') toast.error(t('linkErrors.accountInUse'));
    else toast.error(t('linkErrors.failed'));

    setSearchParams(
      (params) => {
        params.delete(LINK_RESULT_PARAM);
        return params;
      },
      { replace: true },
    );
  }, [linkResult, setSearchParams, t, toast]);
}

export function useConnectedAccounts() {
  const t = useTranslations('account.connectedAccounts');
  const toast = useToast();
  const queryClient = useQueryClient();
  const [isConnecting, setIsConnecting] = useState(false);

  useLinkResultToast();

  const unlinkGoogle = useMutation({
    mutationFn: oauthService.unlinkGoogle,
    onSuccess: () => {
      toast.success(t('unlinked'));
      return queryClient.invalidateQueries(currentUserQuery);
    },
  });

  async function connectGoogle() {
    setIsConnecting(true);

    const user = await queryClient.fetchQuery({ ...currentUserQuery, staleTime: 0 });

    if (user) window.location.assign(googleLinkUrl);
    else setIsConnecting(false);
  }

  return {
    isConnecting,
    connectGoogle,
    isDisconnecting: unlinkGoogle.isPending,
    disconnectGoogle: () => unlinkGoogle.mutate(),
  };
}
