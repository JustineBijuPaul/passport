import { useLocation, Link } from 'react-router-dom';
import { CheckCircle2, Download, Calendar, Home, Mail } from 'lucide-react';
import Button from '../components/ui/Button';
import Card, { CardContent } from '../components/ui/Card';
import Alert from '../components/ui/Alert';

export default function SuccessPage() {
  const location = useLocation();
  const arn = location.state?.arn || 'AR1234567890';

  return (
    <div className="min-h-screen bg-linear-to-b from-green-50 to-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Success Animation */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6 animate-bounce">
              <CheckCircle2 className="h-16 w-16 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              Application Submitted Successfully!
            </h1>
            <p className="text-xl text-gray-600">
              Your passport application has been received and is being processed
            </p>
          </div>

          {/* ARN Display */}
          <Card className="mb-6 border-2 border-green-500">
            <CardContent className="p-8 text-center">
              <p className="text-sm text-gray-600 mb-2">Your Application Reference Number (ARN)</p>
              <div className="text-3xl font-bold text-blue-600 mb-4 tracking-wider">
                {arn}
              </div>
              <Alert type="warning" className="text-left">
                <strong>Important:</strong> Save this reference number. You'll need it to track your application 
                and book your appointment.
              </Alert>
              <div className="flex gap-3 justify-center mt-6">
                <Button variant="outline" className="gap-2">
                  <Download className="h-4 w-4" />
                  Download Receipt
                </Button>
                <Button variant="outline" className="gap-2">
                  <Mail className="h-4 w-4" />
                  Email Receipt
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">What Happens Next?</h2>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Document Verification</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Your documents will be verified within 24-48 hours. You'll receive an email update.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Book Your Appointment</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Once verified, book an appointment at your nearest Passport Seva Kendra.
                    </p>
                    <Link to="/appointments">
                      <Button variant="outline" size="sm" className="mt-2 gap-2">
                        <Calendar className="h-4 w-4" />
                        Book Appointment Now
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Visit PSK</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Visit the PSK on your appointment date with original documents for biometric verification.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Police Verification</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Local police will verify your address (typically within 15-20 days).
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-semibold">
                    5
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Passport Dispatch</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Your passport will be dispatched to your address via Speed Post within 7-10 days after police verification.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Track Application */}
          <Card className="mb-6">
            <CardContent className="p-6 bg-blue-50">
              <h3 className="font-semibold text-gray-900 mb-3">Track Your Application</h3>
              <p className="text-sm text-gray-600 mb-4">
                You can check the status of your application anytime using your ARN.
              </p>
              <Link to={`/track?arn=${arn}`}>
                <Button className="w-full">Track Application Status</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Additional Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/" className="flex-1">
              <Button variant="outline" className="w-full gap-2">
                <Home className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <Button variant="ghost" className="gap-2">
              <Mail className="h-4 w-4" />
              Contact Support
            </Button>
          </div>

          {/* Support Info */}
          <div className="mt-8 text-center text-sm text-gray-600">
            <p>Need help? Call us at <strong className="text-gray-900">1800-258-1800</strong></p>
            <p className="mt-1">Monday to Saturday, 8:00 AM - 8:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
}
