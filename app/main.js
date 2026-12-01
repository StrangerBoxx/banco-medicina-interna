/* =====================================================================
   ARRANQUE de la aplicación
   ===================================================================== */
(function (App) {
  "use strict";

  App.hydrateIcons(document);
  App.UI.wireModals();
  App.Mascota.init();
  App.Banco.init();
  App.Temas.registerFromQuestions(App.Banco.all()); // por si se borraron los temas nuevos pero no las preguntas
  App.ImportarController.init();
  App.GestionarController.init();
  App.EstudioController.init();
})(window.App);
