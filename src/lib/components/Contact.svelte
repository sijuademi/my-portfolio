<script>
	/**
	 * Contact — form with client-side validation and animated feedback.
	 *
	 * React analogy: useState for form fields + error state, onChange handlers,
	 * onSubmit handler with validation. In Svelte 5, $state replaces useState.
	 */
	import { reveal } from '$lib/actions/reveal.js';
	import { isValidEmail, escapeHtml } from '$lib/utils/index.js';

	let name = $state('');
	let email = $state('');
	let message = $state('');

	/** @type {{ name?: string, email?: string, message?: string }} */
	let errors = $state({});
	let submitted = $state(false);
	let submitting = $state(false);

	function validate() {
		/** @type {{ name?: string, email?: string, message?: string }} */
		const e = {};

		const trimmedName = name.trim();
		const trimmedEmail = email.trim();
		const trimmedMessage = message.trim();

		if (!trimmedName) e.name = 'Name is required';
		else if (trimmedName.length > 100) e.name = 'Name must be under 100 characters';

		if (!trimmedEmail) e.email = 'Email is required';
		else if (!isValidEmail(trimmedEmail)) e.email = 'Please enter a valid email';

		if (!trimmedMessage) e.message = 'Message is required';
		else if (trimmedMessage.length < 10) e.message = 'Message must be at least 10 characters';
		else if (trimmedMessage.length > 2000) e.message = 'Message must be under 2000 characters';

		errors = e;
		return Object.keys(e).length === 0;
	}

	/** @param {Event} event */
	async function handleSubmit(event) {
		event.preventDefault();
		if (!validate()) return;

		submitting = true;

		// Sanitize inputs
		const sanitized = {
			name: escapeHtml(name.trim()),
			email: escapeHtml(email.trim()),
			message: escapeHtml(message.trim())
		};

		// Simulate submission (replace with actual API call)
		await new Promise((r) => setTimeout(r, 1500));

		// Log sanitized data (replace with actual send logic)
		console.info('Contact form submitted:', sanitized);

		submitting = false;
		submitted = true;
		name = '';
		email = '';
		message = '';
	}
</script>

<section id="contact" class="px-4 py-24" aria-label="Contact">
	<div class="mx-auto max-w-2xl">
		<div use:reveal class="mb-12 text-center">
			<h2 class="mb-4 text-3xl font-bold sm:text-4xl">
				Get In <span class="text-accent">Touch</span>
			</h2>
			<p class="text-text-secondary">
				Have a project in mind or just want to say hello? I'd love to hear from you.
			</p>
		</div>

		{#if submitted}
			<div
				use:reveal
				class="rounded-xl border border-success/30 bg-success/10 p-8 text-center"
				role="status"
			>
				<div class="mb-4 text-4xl">✉️</div>
				<h3 class="mb-2 text-xl font-bold text-success">Message Sent!</h3>
				<p class="text-text-secondary">Thank you for reaching out. I'll get back to you soon.</p>
				<button
					onclick={() => (submitted = false)}
					class="mt-4 text-sm text-accent underline underline-offset-4 hover:text-accent-hover"
				>
					Send another message
				</button>
			</div>
		{:else}
			<form
				use:reveal
				onsubmit={handleSubmit}
				class="space-y-6 rounded-xl border border-border bg-bg-card p-6 sm:p-8"
				novalidate
			>
				<!-- Name -->
				<div>
					<label for="contact-name" class="mb-2 block text-sm font-medium">Name</label>
					<input
						id="contact-name"
						type="text"
						bind:value={name}
						maxlength="100"
						placeholder="Your name"
						class="w-full rounded-lg border bg-bg-secondary px-4 py-3 text-sm transition-colors duration-200 placeholder:text-text-secondary/50 focus:border-accent focus:outline-none {errors.name
							? 'border-error'
							: 'border-border'}"
						aria-invalid={errors.name ? 'true' : undefined}
						aria-describedby={errors.name ? 'name-error' : undefined}
					/>
					{#if errors.name}
						<p id="name-error" class="mt-1 text-xs text-error" role="alert">{errors.name}</p>
					{/if}
				</div>

				<!-- Email -->
				<div>
					<label for="contact-email" class="mb-2 block text-sm font-medium">Email</label>
					<input
						id="contact-email"
						type="email"
						bind:value={email}
						placeholder="you@example.com"
						class="w-full rounded-lg border bg-bg-secondary px-4 py-3 text-sm transition-colors duration-200 placeholder:text-text-secondary/50 focus:border-accent focus:outline-none {errors.email
							? 'border-error'
							: 'border-border'}"
						aria-invalid={errors.email ? 'true' : undefined}
						aria-describedby={errors.email ? 'email-error' : undefined}
					/>
					{#if errors.email}
						<p id="email-error" class="mt-1 text-xs text-error" role="alert">{errors.email}</p>
					{/if}
				</div>

				<!-- Message -->
				<div>
					<label for="contact-message" class="mb-2 block text-sm font-medium">Message</label>
					<textarea
						id="contact-message"
						bind:value={message}
						rows="5"
						maxlength="2000"
						placeholder="Tell me about your project..."
						class="w-full resize-none rounded-lg border bg-bg-secondary px-4 py-3 text-sm transition-colors duration-200 placeholder:text-text-secondary/50 focus:border-accent focus:outline-none {errors.message
							? 'border-error'
							: 'border-border'}"
						aria-invalid={errors.message ? 'true' : undefined}
						aria-describedby={errors.message ? 'message-error' : undefined}
					></textarea>
					{#if errors.message}
						<p id="message-error" class="mt-1 text-xs text-error" role="alert">
							{errors.message}
						</p>
					{/if}
					<p class="mt-1 text-right text-xs text-text-secondary">{message.length}/2000</p>
				</div>

				<button
					type="submit"
					disabled={submitting}
					class="w-full rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/25 disabled:cursor-not-allowed disabled:opacity-60"
				>
					{#if submitting}
						<span class="inline-flex items-center gap-2">
							<svg class="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
								<circle
									cx="12"
									cy="12"
									r="10"
									stroke="currentColor"
									stroke-width="4"
									class="opacity-25"
								/>
								<path
									fill="currentColor"
									d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
									class="opacity-75"
								/>
							</svg>
							Sending…
						</span>
					{:else}
						Send Message
					{/if}
				</button>
			</form>
		{/if}
	</div>
</section>
