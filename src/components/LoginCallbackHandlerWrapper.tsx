import React from 'react';
import { LoginCallbackHandler, OidcClientError } from 'hds-react';
import { useNavigate } from 'react-router';
import Loader from './loader/Loader';
import { captureException } from '@sentry/react';
import { isExpectedAuthError } from '../utils/sentry';

const LoginCallbackHandlerWrapper = (): React.ReactElement => {
  const navigate = useNavigate();
  const success = () => {
    navigate('/');
  };
  const error = (e: OidcClientError | undefined) => {
    if (!isExpectedAuthError(e)) {
      captureException(e);
    }
    navigate('/authError');
  };
  return (
    <LoginCallbackHandler onSuccess={success} onError={error}>
      <Loader />
    </LoginCallbackHandler>
  );
};

export default LoginCallbackHandlerWrapper;
