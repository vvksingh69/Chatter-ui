//Format the First Character of the error message , such that it always remains uppercase.
const formatErrorMessage = (errorMessage: string) => {
  return errorMessage.charAt(0).toUpperCase() + errorMessage.slice(1);
};

const extractErrorMessage = (error: any) => {
  const errorMessage =
    error.graphQLErrors[0]?.extensions?.originalError?.message;
  if (!errorMessage) {
    return;
  }
  if (Array.isArray(errorMessage)) {
    console.log(errorMessage);
    return formatErrorMessage(errorMessage[0]);
  } else {
    console.log(errorMessage);
    return formatErrorMessage(errorMessage);
  }
};

export { extractErrorMessage };
