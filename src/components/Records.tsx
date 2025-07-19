import { useState } from "react";
import {
  FileText,
  FileSpreadsheet,
  ClipboardList,
  MapPin,
  Calendar,
  Download,
} from "lucide-react";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";
import SimpleNavbar from "@/components/SimpleNavbar";
import recordsData from "@/data/records.json";

interface Record {
  id: string;
  title: string;
  description: string;
  type: string;
  uploadDate: string;
  fileContent: string;
}

export default function Records() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const records: Record[] = recordsData;

  const getRecordIcon = (type: string) => {
    switch (type) {
      case "agreement":
      case "bylaw":
        return <FileText className="text-[#8B5A2B] mr-3" size={24} />;
      case "financial":
        return <FileSpreadsheet className="text-[#8B5A2B] mr-3" size={24} />;
      case "minutes":
        return <ClipboardList className="text-[#8B5A2B] mr-3" size={24} />;
      case "map":
        return <MapPin className="text-[#8B5A2B] mr-3" size={24} />;
      case "schedule":
        return <Calendar className="text-[#8B5A2B] mr-3" size={24} />;
      default:
        return <FileText className="text-[#8B5A2B] mr-3" size={24} />;
    }
  };

  const getFilteredRecords = () => {
    let filtered = records;

    if (activeCategory !== "all") {
      filtered = filtered.filter(record => record.type === activeCategory);
    }

    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(record => 
        record.title.toLowerCase().includes(search) || 
        record.description.toLowerCase().includes(search) ||
        record.type.toLowerCase().includes(search)
      );
    }

    return filtered;
  };

  const filteredRecords = getFilteredRecords();

  return (
    <div className="bg-[#F5F5DC] min-h-screen">
      <SimpleNavbar />
      <main className="pt-14 md:pt-16">
        <section className="py-16 bg-[#F5F5DC] bg-opacity-50 min-h-screen">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-[#4A7C39] mb-4">
              Ranch Records
            </h2>
            <p className="text-start max-w-3xl mb-6">
              Access important records related to Riverwood Ranch. These
              resources provide guidelines, policies, and other essential
              information for property owners.
            </p>
            
            <div className="flex justify-between mb-8">
              <input
                type="text"
                placeholder="Search records..."
                className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md shadow focus:outline-none focus:ring-2 focus:ring-[#4A7C39]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="mb-8 flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2 rounded text-sm font-medium flex items-center space-x-1 border ${
                  activeCategory === 'all'
                    ? 'bg-[#4A7C39] text-white border-[#4A7C39] shadow-md'
                    : 'bg-white border-gray-300 hover:bg-gray-50'
                }`}
              >
                <span>All</span>
                <span className="ml-1.5 inline-flex items-center justify-center bg-opacity-50 rounded-sm text-xs font-semibold h-5 min-w-[20px] px-1.5 bg-white text-[#4A7C39]">
                  {records.length}
                </span>
              </button>
              
              <button
                onClick={() => setActiveCategory('agreement')}
                className={`px-4 py-2 rounded text-sm font-medium flex items-center space-x-1 border ${
                  activeCategory === 'agreement'
                    ? 'bg-[#4A7C39] text-white border-[#4A7C39] shadow-md'
                    : 'bg-white border-gray-300 hover:bg-gray-50'
                }`}
              >
                <FileText className="w-4 h-4 mr-1" />
                <span>Agreements</span>
                <span className="ml-1.5 inline-flex items-center justify-center bg-opacity-50 rounded text-xs font-semibold h-5 min-w-[20px] px-1 bg-white text-[#4A7C39]">
                  {records.filter(r => r.type === 'agreement').length}
                </span>
              </button>
              
              <button
                onClick={() => setActiveCategory('bylaw')}
                className={`px-4 py-2 rounded text-sm font-medium flex items-center space-x-1 border ${
                  activeCategory === 'bylaw'
                    ? 'bg-[#4A7C39] text-white border-[#4A7C39] shadow-md'
                    : 'bg-white border-gray-300 hover:bg-gray-50'
                }`}
              >
                <FileText className="w-4 h-4 mr-1" />
                <span>Bylaws</span>
                <span className="ml-1.5 inline-flex items-center justify-center bg-opacity-50 rounded text-xs font-semibold h-5 min-w-[20px] px-1 bg-white text-[#4A7C39]">
                  {records.filter(r => r.type === 'bylaw').length}
                </span>
              </button>
              
              <button
                onClick={() => setActiveCategory('financial')}
                className={`px-4 py-2 rounded text-sm font-medium flex items-center space-x-1 border ${
                  activeCategory === 'financial'
                    ? 'bg-[#4A7C39] text-white border-[#4A7C39] shadow-md'
                    : 'bg-white border-gray-300 hover:bg-gray-50'
                }`}
              >
                <FileSpreadsheet className="w-4 h-4 mr-1" />
                <span>Financial</span>
                <span className="ml-1.5 inline-flex items-center justify-center bg-opacity-50 rounded text-xs font-semibold h-5 min-w-[20px] px-1 bg-white text-[#4A7C39]">
                  {records.filter(r => r.type === 'financial').length}
                </span>
              </button>
              
              <button
                onClick={() => setActiveCategory('minutes')}
                className={`px-4 py-2 rounded text-sm font-medium flex items-center space-x-1 border ${
                  activeCategory === 'minutes'
                    ? 'bg-[#4A7C39] text-white border-[#4A7C39] shadow-md'
                    : 'bg-white border-gray-300 hover:bg-gray-50'
                }`}
              >
                <ClipboardList className="w-4 h-4 mr-1" />
                <span>Minutes</span>
                <span className="ml-1.5 inline-flex items-center justify-center bg-opacity-50 rounded text-xs font-semibold h-5 min-w-[20px] px-1 bg-white text-[#4A7C39]">
                  {records.filter(r => r.type === 'minutes').length}
                </span>
              </button>
              
              <button
                onClick={() => setActiveCategory('map')}
                className={`px-4 py-2 rounded text-sm font-medium flex items-center space-x-1 border ${
                  activeCategory === 'map'
                    ? 'bg-[#4A7C39] text-white border-[#4A7C39] shadow-md'
                    : 'bg-white border-gray-300 hover:bg-gray-50'
                }`}
              >
                <MapPin className="w-4 h-4 mr-1" />
                <span>Maps</span>
                <span className="ml-1.5 inline-flex items-center justify-center bg-opacity-50 rounded text-xs font-semibold h-5 min-w-[20px] px-1 bg-white text-[#4A7C39]">
                  {records.filter(r => r.type === 'map').length}
                </span>
              </button>
              
              <button
                onClick={() => setActiveCategory('schedule')}
                className={`px-4 py-2 rounded text-sm font-medium flex items-center space-x-1 border ${
                  activeCategory === 'schedule'
                    ? 'bg-[#4A7C39] text-white border-[#4A7C39] shadow-md'
                    : 'bg-white border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Calendar className="w-4 h-4 mr-1" />
                <span>Schedules</span>
                <span className="ml-1.5 inline-flex items-center justify-center bg-opacity-50 rounded text-xs font-semibold h-5 min-w-[20px] px-1 bg-white text-[#4A7C39]">
                  {records.filter(r => r.type === 'schedule').length}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {filteredRecords.length > 0 ? (
                filteredRecords.map((record) => (
                  <div
                    key={record.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="p-6">
                      <div className="flex justify-between mb-1">
                        <div className="flex items-center">
                          {getRecordIcon(record.type)}
                          <h3 className="font-semibold text-lg">{record.title}</h3>
                        </div>
                        <a
                          href={record.fileContent}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-[#4A7C39]"
                        >
                          <Download className="w-4 h-4" />
                        </a>
                      </div>
                      <p className="text-sm mb-4 text-gray-600 ml-9">
                        {record.description}
                      </p>
                      <div className="flex justify-start items-center ml-9">
                        <span className="text-xs text-gray-500">
                          Updated: {new Date(record.uploadDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-12 text-center">
                  <p className="text-gray-500">
                    {searchTerm
                      ? "No records match your search criteria."
                      : "No records available."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}