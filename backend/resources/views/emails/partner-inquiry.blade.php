<h2>New Partnership Enquiry</h2>

<p>A new partnership enquiry has been submitted through the BeOnline ICT website.</p>

<h3>Company Information</h3>
<p><strong>Company:</strong> {{ $partner->company_name }}</p>
<p><strong>Website:</strong> {{ $partner->website }}</p>
<p><strong>Location:</strong> {{ $partner->country_city }}</p>
<p><strong>Address:</strong> {{ $partner->address }}</p>
<p><strong>Industry:</strong> {{ $partner->industry }}</p>
<p><strong>Partnership Category:</strong> {{ $partner->category }}</p>

<h3>Contact Information</h3>
<p><strong>Contact Person:</strong> {{ $partner->contact_name }}</p>
<p><strong>Position:</strong> {{ $partner->contact_title }}</p>
<p><strong>Email:</strong> {{ $partner->business_email }}</p>
<p><strong>Phone:</strong> {{ $partner->business_phone }}</p>

<h3>Partnership Details</h3>
<p><strong>Technologies and Specializations:</strong></p>
<p>{{ $partner->technologies }}</p>

<p><strong>Proposed Partnership and Mutual Value:</strong></p>
<p>{{ $partner->value }}</p>

<p><strong>Certifications and Authorizations:</strong></p>
<p>{{ $partner->certifications }}</p>

<p><strong>Company Profile:</strong>
{{ $partner->document_path ? 'Attached to this email.' : 'No document attached.' }}
</p>

<hr>
<p>Submitted through the BeOnline ICT website.</p>