import useSWR from "swr";

async function fetchAPI(key) {
  const response = await fetch(key);
  const responseBody = await response.json();

  if (!response.ok) {
    const error = new Error(responseBody.message || "Falha ao carregar status");
    error.info = responseBody;
    error.status = response.status;
    throw error;
  }

  return responseBody;
}

function UpdatedAt({ isLoading, data, error }) {
  if (error) {
    return <div>Última atualização: indisponível</div>;
  }

  let updatedAtText = "Carregando...";

  if (!isLoading && data?.updated_at) {
    updatedAtText = new Date(data.updated_at).toLocaleString("pt-BR");
  }

  return <div>Última atualização: {updatedAtText}</div>;
}

function DatabaseStatusInformation({ isLoading, data, error }) {
  if (error) {
    return (
      <div>
        Não foi possível conectar ao banco. Rode{" "}
        <code>npm run services:up</code> e tente de novo.
      </div>
    );
  }

  let databaseText = "Carregando...";

  if (!isLoading && data?.dependencies?.database) {
    const database = data.dependencies.database;
    databaseText = (
      <>
        <div>Versão: {database.version ?? "—"}</div>
        <div>Máximo de conexões: {database.max_connections}</div>
        <div>Conexões abertas: {database.opened_connections}</div>
      </>
    );
  }

  return <>{databaseText}</>;
}

export default function StatusPage() {
  const { isLoading, data, error } = useSWR("/api/v1/status", fetchAPI, {
    refreshInterval: 2000,
  });

  return (
    <>
      <h1>Status</h1>
      <UpdatedAt isLoading={isLoading} data={data} error={error} />
      <h2>Banco de dados</h2>
      <DatabaseStatusInformation
        isLoading={isLoading}
        data={data}
        error={error}
      />
    </>
  );
}
