const clientServices = {
  async getCommits(commitPayload?: { repo?: string }) {
    const params = new URLSearchParams(commitPayload);

    if (!commitPayload?.repo) {
      params.delete("repo");
    }

    return request(
      fetch("/api/commits?" + params, {
        method: "get",
      })
    );
  },
};

async function formatResponse(response: Response) {
  if (response.ok) {
    const data = await response.json();

    return {
      data,
      error: null,
      loading: false,
    };
  }

  return {
    data: null,
    error: response.statusText,
    loading: false,
  };
}

function formatError(error: unknown) {
  return {
    error: error,
    data: null,
    loading: false,
  };
}

async function request(request: Promise<Response>) {
  try {
    const res = await request;
    return await formatResponse(res);
  } catch (err) {
    return formatError(err);
  }
}

export default clientServices;
