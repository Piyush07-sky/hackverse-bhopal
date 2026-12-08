<div>
                <p className="text-lg font-bold">
                  {stats.mySeat.label} ({stats.mySeat.zone.split(' ')[0]})
                </p>
                <p className="text-[11px] text-emerald-300/90 mt-0.5">{stats.mySeat.slot}</p>
              </div>
              <button
                type="button"
                onClick={() => onReleaseSeat(stats.mySeat.id)}
                className="px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-rose-200 text-xs font-semibold transition-all"
              >
                Release
              </button>
            </div>
          ) : (
            <p className="text-sm text-slate-300 mt-1.5">No seat reserved yet</p>
          )}
        </div>
      </div>

      {/* Zone Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 rounded-2xl p-3">
        <div className="flex flex-wrap items-center gap-2">
          {zones.map((zone) => (
            <button
              key={zone}
              type="button"
              onClick={() => setSelectedZone(zone)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedZone === zone
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/50'
                  : 'bg-slate-950/70 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {zone === 'ALL' ? 'All Library Zones' : zone}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-400 px-2">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Available
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Occupied
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-500" /> Maintenance
          </span>
        </div>
      </div>

      {/* Zone Grids */}
      <div className="space-y-6">
        {filteredZones.map((zoneName) => {
          const zoneSeats = seats.filter((s) => s.zone === zoneName);
          const ZoneIcon =
            zoneName === 'Digital & Laptop Zone'
              ? Laptop
              : zoneName === 'Collaborative Pods'
              ? Users
              : BookOpen;

          return (
            <div
              key={zoneName}
              className="bg-slate-900/75 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    <ZoneIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{zoneName}</h3>
                    <p className="text-xs text-slate-400">
                      {zoneSeats.filter((s) => s.status === 'AVAILABLE').length} of{' '}
                      {zoneSeats.length} seats available
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                {zoneSeats.map((seat) => {
                  const isMine = seat.bookedBy === currentUser.enrollmentId;
                  const isAvailable = seat.status === 'AVAILABLE';
                  const isMaintenance = seat.status === 'MAINTENANCE';

                  return (
                    <button
                      key={seat.id}
                      type="button"
                      disabled={!isAvailable && !isMine}
                      onClick={() => {
                        if (isAvailable) setActiveSeat(seat);
                      }}
                      className={`p-3.5 rounded-2xl border text-left transition-all relative ${
                        isMine
                          ? 'bg-emerald-950/80 border-emerald-400 ring-2 ring-emerald-400/30 text-white'
                          : isAvailable
                          ? 'bg-slate-950/80 border-slate-700/80 hover:border-emerald-500 hover:bg-slate-900 text-white cursor-pointer'
                          : isMaintenance
                          ? 'bg-slate-950/40 border-slate-800/60 text-slate-500 cursor-not-allowed opacity-60'
                          : 'bg-amber-950/20 border-amber-800/40 text-slate-300 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono font-bold text-sm">{seat.label}</span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase ${
                            isMine
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : isAvailable
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : isMaintenance
                              ? 'bg-slate-800 text-slate-400'
                              : 'bg-amber-500/15 text-amber-300'
                          }`}
                        >
                          {isMine ? 'Yours' : seat.status}
                        </span>
                      </div>

                      <div className="text-[11px] text-slate-400 space-y-1">
                        <p>{seat.hasPower ? '⚡ Power Socket' : 'Standard Desk'}</p>
                        {seat.slot && <p className="text-amber-300/90 truncate">{seat.slot}</p>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Seat Booking Modal */}
      {activeSeat && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">
                Reserve Seat {activeSeat.label}
              </h3>
              <button
                type="button"
                onClick={() => setActiveSeat(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              Zone: <span className="text-slate-200 font-medium">{activeSeat.zone}</span> •{' '}
              {activeSeat.hasPower ? 'Includes Power Outlet' : 'No Power Outlet'}
            </p>

            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Select Time Slot (09:00 – 17:00)
            </label>
            <div className="space-y-2 mb-6">
              {[
                'Morning (09:00 - 13:00)',
                'Afternoon (13:00 - 17:00)',
                'Full Day Pass (09:00 - 17:00)'
              ].map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-left text-sm font-medium flex items-center justify-between transition-all ${
                    selectedSlot === slot
                      ? 'bg-emerald-600/20 border-emerald-500 text-emerald-200'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-400" />
                    {slot}
                  </span>
                  {selectedSlot === slot && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setActiveSeat(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmBooking}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-lg"
              >
                Confirm Seat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// SECTION 6: MODULE 2 - BOOKS CATALOG & RESTRICTED ARCHIVE CLEARANCE
// ============================================================================

function BookCatalogModule({
  books,
  reservedBookIds,
  clearanceRequests,
  onReserveBook,
  onRequestClearance
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('ALL');
  const [accessFilter, setAccessFilter] = useState('ALL');
  const [readerBook, setReaderBook] = useState(null);
  const [clearanceBook, setClearanceBook] = useState(null);
  const [clearancePurpose, setClearancePurpose] = useState('');

  const departments = ['ALL', ...Array.from(new Set(books.map((b) => b.department)))];

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDept = departmentFilter === 'ALL' || book.department === departmentFilter;
      const matchesAccess = accessFilter === 'ALL' || book.accessType === accessFilter;
      return matchesSearch && matchesDept && matchesAccess;
    });
  }, [books, searchQuery, departmentFilter, accessFilter]);

  const handleSubmitClearance = (e) => {
    e.preventDefault();
    if (!clearanceBook || !clearancePurpose.trim()) return;
    onRequestClearance(clearanceBook.id, clearancePurpose.trim());
    setClearancePurpose('');
    setClearanceBook(null);
  };

  return (
    <div className="space-y-6">
      {/* Search & Filters */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by book title, author, or catalog ID (e.g., BK-101)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-700 rounded-xl px-3">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="bg-transparent text-sm text-white py-2.5 focus:outline-none"
            >
              {departments.map((dept) => (
                <option key={dept} value={dept} className="bg-slate-900">
                  {dept === 'ALL' ? 'All Departments' : dept}
                </option>
              ))}
            </select>
          </div>

          <select
            value={accessFilter}
            onChange={(e) => setAccessFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none"
          >
            <option value="ALL">All Access Types</option>
            <option value="FREE">Open Access (Free)</option>
            <option value="RESTRICTED">Restricted Archives</option>
          </select>
        </div>
      </div>

      {/* Books Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filteredBooks.map((book) => {
          const isRestricted = book.accessType === 'RESTRICTED';
          const isReserved = reservedBookIds.includes(book.id);
          const hasRequestedClearance = clearanceRequests.some((r) => r.bookId === book.id);

          return (
            <div
              key={book.id}
              style={TEXTURE_STYLES.cardGrain}
              className="bg-slate-900/85 border border-slate-800 rounded-3xl p-5 flex flex-col justify-between shadow-lg"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
                      {book.id}
                    </span>
                    <span className="text-xs px-2.5 py-1 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-300">
                      {book.department}
                    </span>
                  </div>

                  {isRestricted ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
                      <Lock className="w-3.5 h-3.5" />
                      Restricted
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                      <Unlock className="w-3.5 h-3.5" />
                      Open Access
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white leading-snug">{book.title}</h3>
                <p className="text-xs text-slate-400 mt-1">
                  By {book.author} • Shelf <span className="font-mono text-slate-300">{book.shelf}</span>
                </p>

                <p className="text-sm text-slate-300/90 mt-3 leading-relaxed">
                  {book.description}
                </p>

                {isRestricted && book.restrictionReason && (
                  <div className="mt-3 p-3 rounded-xl bg-amber-950/30 border border-amber-800/40 flex items-start gap-2 text-xs text-amber-200">
                    <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{book.restrictionReason}</span>
                  </div>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-400">
                  Copies:{' '}
                  <strong className="text-white">
                    {book.copiesAvailable}/{book.totalCopies}
                  </strong>
                </span>

                <div className="flex items-center gap-2">
                  {!isRestricted && book.previewContent && (
                    <button
                      type="button"
                      onClick={() => setReaderBook(book)}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all"
                    >
                      Read Preview
                    </button>
                  )}

                  {isRestricted ? (
                    <button
                      type="button"
                      disabled={hasRequestedClearance}
                      onClick={() => setClearanceBook(book)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                        hasRequestedClearance
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 cursor-default'
                          : 'bg-amber-600 hover:bg-amber-500 text-white'
                      }`}
                    >
                      {hasRequestedClearance ? 'Clearance Requested' : 'Request Clearance'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={isReserved || book.copiesAvailable === 0}
                      onClick={() => onReserveBook(book.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                        isReserved
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 cursor-default'
                          : book.copiesAvailable === 0
                          ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                      }`}
                    >
                      {isReserved ? 'Reserved' : 'Reserve Copy'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Digital Paper Preview Modal */}
      {readerBook && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-amber-50 text-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-amber-200">
            <div className="px-6 py-4 bg-amber-100/90 border-b border-amber-200 flex items-center justify-between">
              <div>
                <h3 className="font-serif font-bold text-lg text-slate-900">{readerBook.title}</h3>
                <p className="text-xs text-slate-600">{readerBook.author} • Digital Excerpt</p>
              </div>
              <button
                type="button"
                onClick={() => setReaderBook(null)}
                className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-amber-200/60"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div
              style={TEXTURE_STYLES.paperReader}
              className="p-6 sm:p-8 font-serif text-base leading-7 text-slate-800 min-h-[220px]"
            >
              {readerBook.previewContent}
            </div>
          </div>
        </div>
      )}

      {/* Restricted Archive Clearance Modal */}
      {clearanceBook && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmitClearance}
            className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Request Archive Clearance</h3>
              <button
                type="button"
                onClick={() => setClearanceBook(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-300">
              Item: <strong className="text-white">{clearanceBook.title}</strong>
            </p>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Research / Academic Justification
              </label>
              <textarea
                rows={3}
                required
                value={clearancePurpose}
                onChange={(e) => setClearancePurpose(e.target.value)}
                placeholder="e.g., Final year major project literature survey under Prof. Sharma..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setClearanceBook(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-200 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold"
              >
                Submit Request
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// SECTION 7: MAIN APPLICATION SHELL
// ============================================================================

export default function App() {
  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('jnct_library_users');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('seats');
  const [seats, setSeats] = useState(INITIAL_SEATS);
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [reservedBookIds, setReservedBookIds] = useState([]);
  const [clearanceRequests, setClearanceRequests] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('jnct_library_users', JSON.stringify(users));
    } catch {
      // Ignore storage quota errors
    }
  }, [users]);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleRegister = (newUser) => {
    setUsers((prev) => [...prev, newUser]);
  };

  const handleBookSeat = (seatId, slot) => {
    const alreadyHasSeat = seats.some((s) => s.bookedBy === currentUser.enrollmentId);
    if (alreadyHasSeat) {
      showToast('You already have an active seat. Release it before booking another.', 'error');
      return;
    }
    setSeats((prev) =>
      prev.map((s) =>
        s.id === seatId
          ? { ...s, status: 'OCCUPIED', bookedBy: currentUser.enrollmentId, slot }
          : s
      )
    );
    showToast(`Seat ${seatId} reserved for ${slot}.`, 'success');
  };

  const handleReleaseSeat = (seatId) => {
    setSeats((prev) =>
      prev.map((s) =>
        s.id === seatId ? { ...s, status: 'AVAILABLE', bookedBy: null, slot: null } : s
      )
    );
    showToast(`Seat ${seatId} has been released.`, 'info');
  };

  const handleReserveBook = (bookId) => {
    setBooks((prev) =>
      prev.map((b) =>
        b.id === bookId && b.copiesAvailable > 0
          ? { ...b, copiesAvailable: b.copiesAvailable - 1 }
          : b
      )
    );
    setReservedBookIds((prev) => [...prev, bookId]);
    showToast(`Book ${bookId} reserved for pickup at JNCT Central Library.`, 'success');
  };

  const handleRequestClearance = (bookId, purpose) => {
    setClearanceRequests((prev) => [
      ...prev,
      { bookId, purpose, enrollmentId: currentUser.enrollmentId, status: 'PENDING' }
    ]);
    showToast(`Clearance request submitted for ${bookId}.`, 'success');
  };

  if (!currentUser) {
    return (
      <>
        <AuthScreen
          users={users}
          onRegister={handleRegister}
          onLogin={setCurrentUser}
          showToast={showToast}
        />
        <ToastBanner toast={toast} onClose={() => setToast(null)} />
      </>
    );
  }

  return (
    <div
      style={TEXTURE_STYLES.workspaceDots}
      className="min-h-screen bg-slate-950 text-slate-100 flex flex-col"
    >
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-white leading-tight">
                JNCT Central Library Portal
              </h1>
              <p className="text-xs text-slate-400">
                Open 09:00 – 17:00 • Bhopal Campus
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-1.5 rounded-2xl bg-slate-900 border border-slate-800">
              <GraduationCap className="w-4 h-4 text-emerald-400" />
              <div className="text-xs">
                <p className="font-semibold text-white">{currentUser.fullName}</p>
                <p className="text-slate-400 font-mono">
                  {currentUser.enrollmentId} • {currentUser.branch.split('(')[0].trim()}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setCurrentUser(null);
                showToast('Signed out of JNCT Central Library.', 'info');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition-all"
            >
              <LogOut className="w-4 h-4 text-rose-400" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Module Switcher */}
        <div className="inline-flex items-center gap-2 p-1.5 bg-slate-900 border border-slate-800 rounded-2xl">
          <button
            type="button"
            onClick={() => setActiveTab('seats')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'seats'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Armchair className="w-4 h-4" />
            Seat Alignment
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('books')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'books'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            Books &amp; Archives
          </button>
        </div>

        {activeTab === 'seats' ? (
          <SeatAlignmentModule
            seats={seats}
            currentUser={currentUser}
            onBookSeat={handleBookSeat}
            onReleaseSeat={handleReleaseSeat}
          />
        ) : (
          <BookCatalogModule
            books={books}
            reservedBookIds={reservedBookIds}
            clearanceRequests={clearanceRequests}
            onReserveBook={handleReserveBook}
            onRequestClearance={handleRequestClearance}
          />
        )}
      </main>

      <ToastBanner toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}