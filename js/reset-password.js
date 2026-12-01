const resetForm = document.getElementById("password-reset-form");
const resetMessage = document.getElementById("reset-message");
const returnToLogin = document.getElementById("return-to-login");
let resetClient;

function showResetMessage(text, isError = false) {
  resetMessage.textContent = text;
  resetMessage.classList.toggle("is-error", isError);
}

async function initializePasswordReset() {
  if (!window.portfolioSupabase.isConfigured()) {
    showResetMessage("Password reset is not configured yet. Add the Supabase project URL and public anon key, then request a new reset email.", true);
    returnToLogin.hidden = false;
    return;
  }

  try {
    resetClient = window.portfolioSupabase.getClient();
    const { data, error } = await resetClient.auth.getSession();
    if (error) throw error;

    if (!data.session) {
      showResetMessage("This reset link is invalid, expired, or has already been used. Request a new link from the admin sign-in page.", true);
      returnToLogin.hidden = false;
      return;
    }

    showResetMessage("Choose a new password with at least 10 characters.");
    resetForm.hidden = false;
  } catch (error) {
    console.error("Could not verify the password-reset link:", error);
    showResetMessage(error.message || "Could not verify the reset link. Request a new link and try again.", true);
    returnToLogin.hidden = false;
  }
}

resetForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const password = document.getElementById("new-password").value;
  const confirmation = document.getElementById("confirm-password").value;

  if (password.length < 10) {
    showResetMessage("Choose a password with at least 10 characters.", true);
    return;
  }

  if (password !== confirmation) {
    showResetMessage("The passwords do not match.", true);
    return;
  }

  const submitButton = resetForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "Updating…";

  try {
    const { error } = await resetClient.auth.updateUser({ password });
    if (error) throw error;

    const { error: signOutError } = await resetClient.auth.signOut();
    if (signOutError) throw signOutError;

    resetForm.hidden = true;
    showResetMessage("Your password has been updated. Sign in with your new password.");
    returnToLogin.hidden = false;
  } catch (error) {
    console.error("Could not update the administrator password:", error);
    showResetMessage(error.message || "Could not update the password. Request a new reset link and try again.", true);
    submitButton.disabled = false;
    submitButton.textContent = "Update password";
  }
});

initializePasswordReset();
