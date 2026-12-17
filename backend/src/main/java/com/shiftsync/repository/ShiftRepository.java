package com.shiftsync.repository;
import com.shiftsync.model.Shift;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.Instant;
import java.util.List;

public interface ShiftRepository extends JpaRepository<Shift, Long> {
    List<Shift> findByEmployee_IdOrderByStartTimeAsc(Long employeeId);

    @Query("""
        SELECT COUNT(s) > 0
        FROM Shift s
        WHERE s.employee.id = :employeeId
        AND s.status <> 'CANCELLED'
        AND s.startTime < :endTime
        AND s.endTime > :startTime
    """)
    boolean hasOverlappingShift(@Param("employeeId") Long employeeId, @Param("startTime") Instant startTime, @Param("endTime") Instant endTime);
}