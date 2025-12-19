import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";

export default function TicketDetailsPage() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_SERVER_URL}/tickets/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const data = await res.json();
        if (res.ok) {
          setTicket(data.ticket);
        } else {
          alert(data.message || "Failed to fetch ticket");
        }
      } catch (err) {
        console.error(err);
        alert("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchTicket();
  }, [id]);

  if (loading)
    return <div className="text-center mt-10">Loading ticket details...</div>;
  if (!ticket) return <div className="text-center mt-10">Ticket not found</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Ticket Details</h2>
        <Link to="/" className="btn btn-outline">Back to List</Link>
      </div>

      <div className="card bg-base-200 shadow-xl">
        <div className="card-body">
          <div className="flex justify-between items-start">
            <h3 className="card-title text-2xl">{ticket.title}</h3>
            {ticket.status && (
              <div className={`badge ${ticket.status === 'Open' ? 'badge-success' : 'badge-neutral'} badge-lg`}>
                {ticket.status}
              </div>
            )}
          </div>
          
          <p className="text-lg mt-2">{ticket.description}</p>

          {/* Conditionally render extended details */}
          {ticket.status && (
            <>
              <div className="divider"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ticket.priority && (
                  <div className="stat bg-base-100 rounded-box shadow-sm p-4">
                    <div className="stat-title">Priority</div>
                    <div className="stat-value text-lg">{ticket.priority}</div>
                  </div>
                )}
                
                {ticket.assignedTo && (
                  <div className="stat bg-base-100 rounded-box shadow-sm p-4">
                    <div className="stat-title">Assigned To</div>
                    <div className="stat-value text-lg">{ticket.assignedTo?.email}</div>
                  </div>
                )}

                {ticket.createdAt && (
                  <div className="stat bg-base-100 rounded-box shadow-sm p-4">
                    <div className="stat-title">Created At</div>
                    <div className="stat-value text-lg">{new Date(ticket.createdAt).toLocaleDateString()}</div>
                    <div className="stat-desc">{new Date(ticket.createdAt).toLocaleTimeString()}</div>
                  </div>
                )}
              </div>

              {ticket.relatedSkills?.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-semibold mb-2">Related Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {ticket.relatedSkills.map((skill, index) => (
                      <div key={index} className="badge badge-outline">{skill}</div>
                    ))}
                  </div>
                </div>
              )}

              {ticket.helpfulNotes && (
                <div className="mt-6">
                  <h4 className="font-semibold mb-2 text-lg">AI Helpful Notes:</h4>
                  <div className="bg-base-100 p-6 rounded-xl shadow-inner prose max-w-none">
                    <ReactMarkdown>{ticket.helpfulNotes}</ReactMarkdown>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}