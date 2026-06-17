export class DocumentNotFound extends Error {
  constructor(message = "Documento no encontrado") {
    super(message);
    this.name = "DocumentNotFound";
  }
}

function response(status, err, res) {
  const errores = {};

  for (const campo in err.errors) {
    errores[campo] = err.errors[campo].message;
  }

  return res.status(status).json({
    errores,
  });
}

export function errorHandler(error, req, res, next) {
  console.error(error);

  const cases = {
    ValidationError: () => response(400, error, res),
    DocumentNotFound: () => response(404, error, res),
  };

  if (!cases[error.name]) {
    return res.status(500).json({
      error: "Error desconocido",
    });
  }

  return cases[error.name]();
}
