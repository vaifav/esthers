import { Clock3, MessageCircle, Package, RefreshCw, ShoppingBag } from "lucide-react";
import { ContactInfoItem } from "@/components/ui/contact-info-item";

export function ContactInfo() {
	return (
		<aside className="space-y-10">
			<div>
				<p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
					Contact information
				</p>

				<h2 className="mt-4 font-display text-3xl text-ink">How can we help?</h2>

				<p className="mt-4 max-w-sm text-sm leading-7 text-muted">
					Choose the most relevant enquiry category in the form. It helps organise your
					message and makes it easier to respond.
				</p>
			</div>

			<div className="space-y-7">
				<ContactInfoItem
					icon={<ShoppingBag size={19} />}
					title="Product enquiries"
					description="Questions about styles, sizing, materials, or product details."
				/>

				<ContactInfoItem
					icon={<Package size={19} />}
					title="Order assistance"
					description="Need help with an order? Include your order number in your message."
				/>

				<ContactInfoItem
					icon={<RefreshCw size={19} />}
					title="Returns and exchanges"
					description="Tell us what you need help with regarding a return or exchange."
				/>

				<ContactInfoItem
					icon={<MessageCircle size={19} />}
					title="General questions"
					description="For anything else, select general enquiry and send us a message."
				/>
			</div>

			<div className="border-t border-border pt-7">
				<div className="flex items-start gap-3">
					<Clock3 size={18} className="mt-0.5 shrink-0 text-accent" />
					<div>
						<h3 className="text-sm font-semibold text-ink">Response information</h3>
						<p className="mt-2 text-sm leading-6 text-muted">
							Response times will be communicated once our support process is
							established.
						</p>
					</div>
				</div>
			</div>
		</aside>
	);
}
