export default function Footer() {
  return (
    <footer className="py-12 bg-background border-t border-border">
      <div className="container mx-auto px-6">
        <div className="text-center text-muted-foreground text-sm space-y-4">
          <p>&copy; 2026 CreditClear Agency. All rights reserved.</p>
          <p>FCRA Compliant • Secure Data Handling</p>
          
          <div className="max-w-3xl mx-auto pt-6 border-t border-border/50 mt-6">
            <p className="text-xs leading-relaxed">
              <strong>Disclaimer:</strong> CreditClear is an independent educational resource and referral service. 
              We provide free educational content about credit repair and connect consumers with licensed, 
              professional credit repair organizations. CreditClear does not directly provide credit repair services, 
              legal advice, or financial advice. Results vary based on individual circumstances. 
              Any credit repair services are provided by third-party licensed professionals who operate 
              independently of CreditClear. Please consult with a qualified professional before making 
              any financial decisions.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
